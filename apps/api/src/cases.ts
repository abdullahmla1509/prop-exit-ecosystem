import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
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
  assignee, next_action AS nextAction, created_at AS createdAt, version`;

@Injectable()
export class Cases {
  constructor(private readonly db: Database) {}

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

  async list(query: QueueQuery): Promise<TriageQueue> {
    const filters: string[] = [];
    const values: string[] = [];
    for (const key of ["service", "status", "priority"] as const) {
      const value = query[key];
      if (value) {
        filters.push(key + " = ?");
        values.push(value);
      }
    }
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

  async get(reference: string): Promise<TriageCase> {
    const [rows] = await this.db.pool.execute<(TriageCase & RowDataPacket)[]>(
      `SELECT ${fields} FROM consultation_cases WHERE reference = ?`, [reference],
    );
    if (!rows[0]) throw new NotFoundException("Case not found.");
    return rows[0];
  }

  async update(reference: string, input: CaseUpdate, actor: string) {
    const tx = await this.db.pool.getConnection();
    try {
      await tx.beginTransaction();
      const [rows] = await tx.execute<RowDataPacket[]>(
        "SELECT id, version, status, priority, assignee FROM consultation_cases WHERE reference = ? FOR UPDATE",
        [reference],
      );
      const current = rows[0];
      if (!current) throw new NotFoundException("Case not found.");
      if (current.version !== input.version) throw new ConflictException("This case changed. Reload it and try again.");
      const assignee = input.assignToMe ? actor : null;
      await tx.execute(
        `UPDATE consultation_cases SET status = ?, priority = ?, assignee = ?, next_action = ?,
         version = version + 1, updated_at = UTC_TIMESTAMP() WHERE id = ?`,
        [input.status, input.priority, assignee, input.nextAction, current.id],
      );
      await tx.execute("INSERT INTO case_events (case_id, action, actor, details) VALUES (?, ?, ?, ?)", [
        current.id, "triage.updated", actor,
        JSON.stringify({
          before: { status: current.status, priority: current.priority, assignee: current.assignee },
          after: { status: input.status, priority: input.priority, assignee },
          version: input.version + 1,
        }),
      ]);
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
