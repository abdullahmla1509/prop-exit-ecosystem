import { ConflictException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import type { ConsultationInput, CaseUpdate, QueueQuery, TriageCase, TriageQueue } from "@propexit/contracts";
import { randomUUID } from "node:crypto";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { Database } from "./database";
import { initialPriority } from "./triage";

const pageSize = 20;
const fields = `reference, service, full_name AS fullName, email, phone,
  property_context AS property, summary, deadline, instalment_date AS instalmentDate,
  notice_deadline AS noticeDeadline, payment_status AS paymentStatus,
  notice_received AS noticeReceived, property_stage AS propertyStage,
  transaction_stage AS transactionStage, status, priority, priority_reason AS priorityReason,
  assignee, assignee_account_id AS assigneeAccountId, legacy_assignee AS legacyAssignee,
  converted_client_id AS convertedClientId, converted_case_id AS convertedCaseId,
  converted_at AS convertedAt, conversion_status AS conversionStatus,
  next_action AS nextAction, created_at AS createdAt, version`;

@Injectable()
export class Cases {
  constructor(private readonly db: Database) {}

  async summary(scope: { role: "admin" | "staff"; accountId: number }) {
    const scopeSql = scope.role === "staff" ? " WHERE assignee_account_id = ?" : "";
    const values = scope.role === "staff" ? [scope.accountId] : [];
    const [rows] = await this.db.pool.execute<RowDataPacket[]>(`
      SELECT
        COUNT(*) AS total,
        SUM(status = 'received') AS newCount,
        SUM(priority = 'urgent') AS urgentCount,
        SUM(assignee_account_id IS NULL) AS unassignedCount,
        SUM(status = 'in-review') AS inReviewCount
      FROM consultation_cases${scopeSql}
    `, values);
    const row = rows[0];
    return {
      total: Number(row.total), newCount: Number(row.newCount ?? 0),
      urgentCount: Number(row.urgentCount ?? 0), unassignedCount: Number(row.unassignedCount ?? 0),
      inReviewCount: Number(row.inReviewCount ?? 0),
    };
  }

  async adminUpdate(reference: string, input: {
    status: CaseUpdate["status"]; priority: CaseUpdate["priority"]; nextAction: string;
    assigneeAccountId?: number | null; version: number;
  }, actor: { accountId: number; name: string }) {
    const tx = await this.db.pool.getConnection();
    try {
      await tx.beginTransaction();
      const [rows] = await tx.execute<RowDataPacket[]>(
        "SELECT id, version, status, priority, assignee, assignee_account_id AS assigneeAccountId, converted_case_id AS convertedCaseId FROM consultation_cases WHERE reference = ? FOR UPDATE",
        [reference],
      );
      const current = rows[0];
      if (!current) throw new NotFoundException("Case not found.");
      if (current.version !== input.version) throw new ConflictException("This case changed. Reload it and try again.");
      let assigneeName: string | null = null;
      if (input.assigneeAccountId) {
        const [accounts] = await tx.execute<RowDataPacket[]>(
          "SELECT id, full_name AS fullName, active FROM accounts WHERE id = ?", [input.assigneeAccountId],
        );
        if (!accounts[0]?.active) throw new NotFoundException("The selected account is not active.");
        assigneeName = accounts[0].fullName;
      }
      await tx.execute(
        `UPDATE consultation_cases SET status = ?, priority = ?, assignee = ?, assignee_account_id = ?,
         next_action = ?, version = version + 1, updated_at = UTC_TIMESTAMP() WHERE id = ?`,
        [input.status, input.priority, assigneeName, input.assigneeAccountId ?? null, input.nextAction, current.id],
      );
      if (current.convertedCaseId) {
        await tx.execute(
          `UPDATE cases SET assignee_account_id = ?, next_action = ?, priority = ?,
           version = version + 1, updated_at = UTC_TIMESTAMP() WHERE id = ?`,
          [input.assigneeAccountId ?? null, input.nextAction, input.priority, current.convertedCaseId],
        );
      }
      await tx.execute("INSERT INTO case_events (case_id, action, actor, details) VALUES (?, ?, ?, ?)", [
        current.id, "triage.admin.updated", actor.name,
        JSON.stringify({
          before: { status: current.status, priority: current.priority, assigneeAccountId: current.assigneeAccountId },
          after: { status: input.status, priority: input.priority, assigneeAccountId: input.assigneeAccountId ?? null },
          version: input.version + 1,
        }),
      ]);
      await tx.execute(
        "INSERT INTO audit_events (actor_account_id, actor_email, action, target_type, target_id, details) VALUES (?, ?, 'case.assignment-or-triage.updated', 'consultation_case', ?, ?)",
        [actor.accountId, null, reference, JSON.stringify({
          assigneeAccountId: input.assigneeAccountId ?? null,
          status: input.status,
          priority: input.priority,
        })],
      );
      await tx.commit();
      return { reference, version: input.version + 1 };
    } catch (error) {
      await tx.rollback();
      throw error;
    } finally {
      tx.release();
    }
  }

  async audit(page = 1) {
    const offset = (page - 1) * 30;
    const [count] = await this.db.pool.execute<RowDataPacket[]>("SELECT COUNT(*) AS total FROM audit_events");
    const [rows] = await this.db.pool.execute<RowDataPacket[]>(
      `SELECT a.id, a.actor_account_id AS actorAccountId, COALESCE(ac.email, a.actor_email) AS actorEmail,
       a.action, a.target_type AS targetType, a.target_id AS targetId, a.details, a.created_at AS createdAt
       FROM audit_events a LEFT JOIN accounts ac ON ac.id = a.actor_account_id
       ORDER BY a.created_at DESC, a.id DESC LIMIT 30 OFFSET ?`,
      [offset],
    );
    return { events: rows, total: Number(count[0].total), page, pageSize: 30 };
  }

  async create(input: ConsultationInput): Promise<{ reference: string }> {
    const reference = "PX-" + randomUUID().replaceAll("-", "").slice(0, 20).toUpperCase();
    const { priority, reason } = initialPriority(input);
    const tx = await this.db.pool.getConnection();
    try {
      await tx.beginTransaction();
      const [insert] = await tx.execute<ResultSetHeader>(
        `INSERT INTO consultation_cases (
          reference, request_id, service, full_name, email, phone, property_context, summary,
          deadline, property_stage, transaction_stage, payment_status, instalment_date,
          notice_received, notice_deadline, priority, priority_reason, privacy_version
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          reference, input.requestId, input.service, input.fullName, input.email.toLowerCase(),
          input.phone || null, input.property || null, input.summary || null, input.deadline ?? null,
          input.propertyStage ?? null, input.transactionStage ?? null, input.paymentStatus ?? null,
          input.instalmentDate ?? null, input.noticeReceived ?? null, input.noticeDeadline ?? null,
          priority, reason, "pilot-v1",
        ],
      );
      await tx.execute(
        "INSERT INTO case_events (case_id, action, actor, details) VALUES (?, ?, ?, ?)",
        [insert.insertId, "submitted", "public", JSON.stringify({ service: input.service, priority })],
      );
      await tx.commit();
      return { reference };
    } catch (error) {
      await tx.rollback();
      if ((error as { code?: string }).code === "ER_DUP_ENTRY") {
        const [rows] = await tx.execute<RowDataPacket[]>(
          "SELECT reference FROM consultation_cases WHERE request_id = ?", [input.requestId],
        );
        if (rows[0]) return { reference: rows[0].reference as string };
      }
      throw error;
    } finally {
      tx.release();
    }
  }

  async list(query: QueueQuery, scope: { role: "admin" | "staff"; accountId: number }): Promise<TriageQueue> {
    const filters: string[] = [];
    const values: string[] = [];
    for (const key of ["service", "status", "priority"] as const) {
      const value = query[key];
      if (value) {
        filters.push(key + " = ?");
        values.push(value);
      }
    }
    if (query.q) {
      filters.push("(LOCATE(?, full_name) OR LOCATE(?, reference) OR LOCATE(?, email))")
      values.push(query.q,query.q,query.q)
    }
    if (scope.role === "staff") filters.push("assignee_account_id = ?");
    if (query.unassigned) filters.push("assignee_account_id IS NULL");
    if (query.assigneeAccountId) filters.push("assignee_account_id = ?");
    if (scope.role === "staff") values.push(String(scope.accountId));
    if (query.assigneeAccountId) values.push(String(query.assigneeAccountId));
    const where = filters.length ? "WHERE " + filters.join(" AND ") : "";
    const [count] = await this.db.pool.execute<RowDataPacket[]>(
      `SELECT COUNT(*) AS total FROM consultation_cases ${where}`, values,
    );
    const [rows] = await this.db.pool.execute<(TriageCase & RowDataPacket)[]>(
      `SELECT ${fields} FROM consultation_cases ${where}
       ORDER BY (status = 'closed'), (priority = 'urgent') DESC, created_at DESC, id DESC LIMIT ? OFFSET ?`,
      [...values, pageSize, (query.page - 1) * pageSize],
    );
    return { cases: rows, total: Number(count[0].total), page: query.page, pageSize };
  }

  async get(reference: string, scope: { role: "admin" | "staff"; accountId: number }): Promise<TriageCase> {
    const scopeFilter = scope.role === "staff" ? " AND assignee_account_id = ?" : "";
    const scopeValues = scope.role === "staff" ? [scope.accountId] : [];
    const [rows] = await this.db.pool.execute<(TriageCase & RowDataPacket)[]>(
      `SELECT ${fields} FROM consultation_cases WHERE reference = ?${scopeFilter}`, [reference, ...scopeValues],
    );
    if (!rows[0]) throw new NotFoundException("Case not found.");
    return rows[0];
  }

  async update(reference: string, input: CaseUpdate, actor: { accountId: number; name: string; role: "admin" | "staff" }) {
    const tx = await this.db.pool.getConnection();
    try {
      await tx.beginTransaction();
      const scopeFilter = actor.role === "staff" ? " AND assignee_account_id = ?" : "";
      const scopeValues = actor.role === "staff" ? [actor.accountId] : [];
      const [rows] = await tx.execute<RowDataPacket[]>(
        `SELECT id, version, status, priority, assignee, assignee_account_id AS assigneeAccountId
         FROM consultation_cases WHERE reference = ?${scopeFilter} FOR UPDATE`,
        [reference, ...scopeValues],
      );
      const current = rows[0];
      if (!current) throw new NotFoundException("Case not found.");
      if (current.version !== input.version) throw new ConflictException("This case changed. Reload it and try again.");
      if (actor.role === "staff" && !current.assigneeAccountId) throw new ConflictException("This case is no longer assigned to you.");
      if (actor.role === "staff" && Number(current.assigneeAccountId) !== actor.accountId) throw new ForbiddenException("This case is assigned to another account.");
      await tx.execute(
        `UPDATE consultation_cases SET status = ?, priority = ?, next_action = ?,
         version = version + 1, updated_at = UTC_TIMESTAMP() WHERE id = ?`,
        [input.status, input.priority, input.nextAction, current.id],
      );
      await tx.execute("INSERT INTO case_events (case_id, action, actor, details) VALUES (?, ?, ?, ?)", [
        current.id, "triage.updated", actor.name,
        JSON.stringify({
          before: { status: current.status, priority: current.priority },
          after: { status: input.status, priority: input.priority },
          version: input.version + 1,
        }),
      ]);
      await tx.execute(
        "INSERT INTO audit_events (actor_account_id, action, target_type, target_id, details) VALUES (?, 'triage.updated', 'consultation_case', ?, ?)",
        [actor.accountId, reference, JSON.stringify({ status: input.status, priority: input.priority, version: input.version + 1 })],
      );
      await tx.commit();
      return { reference, version: input.version + 1 };
    } catch (error) {
      await tx.rollback();
      throw error;
    } finally {
      tx.release();
    }
  }
}
