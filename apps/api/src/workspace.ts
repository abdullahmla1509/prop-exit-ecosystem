import {
  BadRequestException, ConflictException, ForbiddenException, Injectable,
  NotFoundException,
} from "@nestjs/common";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { RowDataPacket, ResultSetHeader } from "mysql2";
import type { PoolConnection } from "mysql2/promise";
import { Database } from "./database";

type Scope = { role: "admin" | "staff"; accountId: number; name: string };

@Injectable()
export class Workspace {
  private readonly storageDir = process.env.CASE_STORAGE_DIR ?? "/var/lib/propexit/uploads";

  constructor(private readonly db: Database) {}

  private async authorizedCase(tx: PoolConnection, caseId: number, scope: Scope) {
    const [rows] = await tx.execute<RowDataPacket[]>(
      `SELECT id, reference, assignee_account_id AS assigneeAccountId, version
       FROM cases WHERE id = ? ${scope.role === "staff" ? "AND assignee_account_id = ?" : ""} FOR UPDATE`,
      scope.role === "staff" ? [caseId, scope.accountId] : [caseId],
    );
    if (!rows[0]) throw new ForbiddenException("This case is not available.");
    return rows[0];
  }

  // Hold the assignment lock until the child read (including file retrieval) finishes.
  private async readCase<T>(caseId:number,scope:Scope,read:(tx:PoolConnection)=>Promise<T>) {
    const tx=await this.db.pool.getConnection()
    try {
      await tx.beginTransaction()
      await this.authorizedCase(tx,caseId,scope)
      const result=await read(tx)
      await tx.commit()
      return result
    } catch(e) { await tx.rollback();throw e } finally {tx.release()}
  }

  async activity(caseId:number,scope:Scope){
    return this.readCase(caseId,scope,async tx=>{
      const [rows]=await tx.execute<RowDataPacket[]>("SELECT e.action,e.actor,e.created_at AS createdAt FROM case_events e JOIN cases c ON c.consultation_id=e.case_id WHERE c.id=? ORDER BY e.id DESC LIMIT 100",[caseId])
      return rows
    })
  }

  async suggestions(reference: string, scope: Scope) {
    const [source] = await this.db.pool.execute<RowDataPacket[]>(
      "SELECT id, full_name AS fullName, email, phone, assignee_account_id AS assigneeAccountId, converted_case_id AS convertedCaseId, conversion_status AS conversionStatus, version FROM consultation_cases WHERE reference = ?" + (scope.role==="staff"?" AND assignee_account_id=?":""),
      scope.role==="staff"?[reference,scope.accountId]:[reference],
    );
    if (!source[0]) throw new NotFoundException("Enquiry not found.");
    if (scope.role === "staff" && Number(source[0].assigneeAccountId) !== scope.accountId) {
      throw new ForbiddenException("This enquiry is not assigned to you.");
    }
    const normalizedEmail = String(source[0].email ?? "").toLowerCase();
    const normalizedPhone = String(source[0].phone ?? "").replace(/\D/g, "");
    let matches: RowDataPacket[] = [];
    if (normalizedEmail || normalizedPhone) {
      const clauses: string[] = [];
      const values: string[] = [];
      if (normalizedEmail) { clauses.push("normalized_email = ?"); values.push(normalizedEmail); }
      if (normalizedPhone) { clauses.push("normalized_phone = ?"); values.push(normalizedPhone); }
      const [rows] = await this.db.pool.execute<RowDataPacket[]>(
        `SELECT id, full_name AS fullName, email, phone FROM clients WHERE (${clauses.join(" OR ")}) ${scope.role==="staff"?"AND EXISTS (SELECT 1 FROM cases c WHERE c.client_id=clients.id AND c.assignee_account_id=?)":""} LIMIT 10`,
        scope.role==="staff"?[...values,scope.accountId]:values,
      );
      matches = rows;
    }
    return {
      reference, proposed: {
        fullName: source[0].fullName, email: normalizedEmail || null, phone: source[0].phone || null,
      },
      assigneeAccountId: source[0].assigneeAccountId,
      conversionStatus: source[0].conversionStatus,
      convertedCaseId: source[0].convertedCaseId,
      version: source[0].version,
      matches: matches.map(match => ({ id: match.id, fullName: match.fullName, email: match.email, phone: match.phone })),
    };
  }

  async convert(reference: string, input: {
    version: number; clientId?: number | null; confirmIdentity: true;
    fullName?: string; email?: string; phone?: string; createClient: boolean;
  }, scope: Scope) {
    const tx = await this.db.pool.getConnection();
    try {
      await tx.beginTransaction();
      const [sourceRows] = await tx.execute<RowDataPacket[]>(
        `SELECT id, reference, service, deadline, notice_deadline AS noticeDeadline,
         full_name AS fullName, email, phone, assignee_account_id AS assigneeAccountId,
         converted_case_id AS convertedCaseId, converted_client_id AS convertedClientId,
         conversion_status AS conversionStatus, version, request_id AS requestId
         FROM consultation_cases WHERE reference = ? ${scope.role==="staff"?"AND assignee_account_id=?":""} FOR UPDATE`,
        scope.role==="staff"?[reference,scope.accountId]:[reference],
      );
      const source = sourceRows[0];
      if (!source) throw new NotFoundException("Enquiry not found.");
      if (scope.role === "staff" && Number(source.assigneeAccountId) !== scope.accountId) {
        throw new ForbiddenException("This enquiry is not assigned to you.");
      }
      if (source.conversionStatus === "converted" && source.convertedCaseId) {
        await tx.commit();
        return { caseId: Number(source.convertedCaseId), reference: source.reference, converted: true, retried: true };
      }
      if (source.version !== input.version) throw new ConflictException("This enquiry changed. Reload it before conversion.");
      let clientId = input.clientId ?? null;
      if (clientId) {
        const [clients] = await tx.execute<RowDataPacket[]>("SELECT id FROM clients WHERE id = ?"+(scope.role==="staff"?" AND EXISTS (SELECT 1 FROM cases c WHERE c.client_id=clients.id AND c.assignee_account_id=?)":"")+" LOCK IN SHARE MODE", scope.role==="staff"?[clientId,scope.accountId]:[clientId]);
        if (!clients[0]) throw new BadRequestException("The selected client does not exist.");
      } else if (input.createClient) {
        const fullName = input.fullName?.trim() || source.fullName;
        const email = input.email?.trim().toLowerCase() || String(source.email).toLowerCase();
        const phone = input.phone?.trim() || source.phone || null;
        const normalizedPhone = phone ? phone.replace(/\D/g, "") : null;
        const [insertClient] = await tx.execute<ResultSetHeader>(
          `INSERT INTO clients (full_name,email,phone,normalized_email,normalized_phone,source_record)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [fullName, email, phone, email, normalizedPhone, source.requestId],
        );
        clientId = insertClient.insertId;
      } else {
        throw new BadRequestException("Create a client or explicitly link an existing verified match.");
      }
      const caseReference = "PX-" + randomUUID().replaceAll("-", "").slice(0, 20).toUpperCase();
      const [insertCase] = await tx.execute<ResultSetHeader>(
        `INSERT INTO cases
         (reference,consultation_id,client_id,assignee_account_id,service,status,priority,next_action,original_deadline,notice_deadline)
         VALUES (?, ?, ?, ?, ?, 'open', 'routine', ?, ?, ?)`,
        [caseReference, source.id, clientId, source.assigneeAccountId,
         source.service, "", source.deadline, source.noticeDeadline],
      );
      await tx.execute(
        `UPDATE consultation_cases
         SET converted_client_id=?, converted_case_id=?, converted_at=UTC_TIMESTAMP(),
             conversion_status='converted', version=version+1, updated_at=UTC_TIMESTAMP()
         WHERE id=?`,
        [clientId, insertCase.insertId, source.id],
      );
      await tx.execute(
        "INSERT INTO case_events (case_id,action,actor,details) VALUES (?, 'converted', ?, ?)",
        [source.id, scope.name, JSON.stringify({ sourceReference: reference, caseId: insertCase.insertId })],
      );
      await tx.execute(
        "INSERT INTO audit_events (actor_account_id,action,target_type,target_id,details) VALUES (?, 'enquiry.converted', 'case', ?, ?)",
        [scope.accountId, caseReference, JSON.stringify({ sourceReference: reference, clientId })],
      );
      await tx.commit();
      return { caseId: insertCase.insertId, reference: caseReference, converted: true, retried: false };
    } catch (error) {
      await tx.rollback();
      if((error as {code?:string}).code==="ER_DUP_ENTRY")throw new ConflictException("This record needs an administrator to confirm the client match.")
      throw error;
    } finally {
      tx.release();
    }
  }

  async listCases(scope: Scope) {
    const staffFilter = scope.role === "staff" ? " WHERE c.assignee_account_id = ?" : "";
    const values = scope.role === "staff" ? [scope.accountId] : [];
    const [rows] = await this.db.pool.execute<RowDataPacket[]>(
      `SELECT c.id,c.reference,cl.full_name AS clientName,c.service,c.status,c.priority,
              c.original_deadline AS originalDeadline,c.notice_deadline AS noticeDeadline,
              c.next_action AS nextAction,c.updated_at AS updatedAt,c.version,
              a.full_name AS assignee,
              c.assignee_account_id AS assigneeAccountId
       FROM cases c JOIN clients cl ON cl.id=c.client_id
       LEFT JOIN accounts a ON a.id=c.assignee_account_id
       LEFT JOIN consultation_cases cc ON cc.id=c.consultation_id
       ${staffFilter} ORDER BY c.updated_at DESC`,
      values,
    );
    return rows;
  }

  async getCase(caseId: number, scope: Scope) {
    return this.readCase(caseId,scope,async tx=>{
      const [rows] = await tx.execute<RowDataPacket[]>(
        `SELECT c.*,cl.full_name AS clientName,cl.email AS clientEmail,cl.phone AS clientPhone,
                cc.service AS service,
                cc.reference AS consultationReference,
                a.full_name AS assignee,
                c.assignee_account_id AS assigneeAccountId
         FROM cases c JOIN clients cl ON cl.id=c.client_id
         JOIN consultation_cases cc ON cc.id=c.consultation_id
         LEFT JOIN accounts a ON a.id=c.assignee_account_id
         WHERE c.id=?`,
        [caseId],
      );
      return rows[0];
    });
  }

  async updateCase(caseId: number, input: {
    status: "open"|"in-progress"|"awaiting-client"|"awaiting-third-party"|"closed";
    originalDeadline?: string|null; noticeDeadline?: string|null; nextAction: string; version: number;
  }, scope: Scope) {
    const tx = await this.db.pool.getConnection();
    try {
      await tx.beginTransaction();
      const current = await this.authorizedCase(tx, caseId, scope);
      if (Number(current.version) !== input.version) throw new ConflictException("This case changed. Reload it.");
      await tx.execute(
        `UPDATE cases SET status=?, original_deadline=?, notice_deadline=?, next_action=?,
         version=version+1, updated_at=UTC_TIMESTAMP() WHERE id=?`,
        [input.status,input.originalDeadline ?? null,input.noticeDeadline ?? null,input.nextAction,caseId],
      );
      await tx.execute(
        "INSERT INTO audit_events (actor_account_id,action,target_type,target_id,details) VALUES (?, 'case.details.updated', 'case', ?, ?)",
        [scope.accountId,String(caseId),JSON.stringify({ status:input.status, originalDeadline:input.originalDeadline ?? null, noticeDeadline:input.noticeDeadline ?? null })],
      );
      await tx.commit();
      return { id: caseId, version: input.version + 1 };
    } catch (error) { await tx.rollback(); throw error; } finally { tx.release(); }
  }

  async addNote(caseId: number, body: string, scope: Scope) {
    const tx = await this.db.pool.getConnection();
    try {
      await tx.beginTransaction();
      await this.authorizedCase(tx, caseId, scope);
      const [result] = await tx.execute<ResultSetHeader>(
        "INSERT INTO case_notes (case_id,author_account_id,body) VALUES (?, ?, ?)",
        [caseId, scope.accountId, body],
      );
      await tx.execute(
        "INSERT INTO audit_events (actor_account_id,action,target_type,target_id,details) VALUES (?, 'case.note.added', 'case', ?, '{}')",
        [scope.accountId, String(caseId)],
      );
      await tx.commit();
      return { id: result.insertId };
    } catch (error) { await tx.rollback(); throw error; } finally { tx.release(); }
  }

  async notes(caseId: number, scope: Scope) {
    return this.readCase(caseId,scope,async tx=>{
      const [rows] = await tx.execute<RowDataPacket[]>(
        `SELECT n.id,n.body,n.status,n.created_at AS createdAt,n.updated_at AS updatedAt,a.full_name AS author
         FROM case_notes n JOIN accounts a ON a.id=n.author_account_id
         WHERE n.case_id=? ORDER BY n.created_at DESC`,
        [caseId],
      );
      return rows;
    });
  }

  async addDocument(caseId: number, input: {
    category: string; filename: string; mimeType: string; contentBase64: string;
  }, scope: Scope) {
    const buffer = Buffer.from(input.contentBase64, "base64");
    if (buffer.length < 4 || buffer.length > 10 * 1024 * 1024) throw new BadRequestException("Invalid file size.");
    const allowed =
      (input.mimeType === "application/pdf" && buffer.subarray(0, 4).toString("ascii") === "%PDF") ||
      (input.mimeType === "image/png" && buffer.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) ||
      (input.mimeType === "image/jpeg" && buffer[0] === 255 && buffer[1] === 216);
    if (!allowed) throw new BadRequestException("The file content does not match the allowed type.");
    await mkdir(this.storageDir, { recursive: true });
    const storageKey = randomUUID();
    const tx = await this.db.pool.getConnection();
    let fileWritten = false;
    try {
      await tx.beginTransaction();
      await this.authorizedCase(tx, caseId, scope);
      await writeFile(join(this.storageDir, storageKey), buffer, { flag: "wx", mode: 0o600 });
      fileWritten = true;
      const [result] = await tx.execute<ResultSetHeader>(
        `INSERT INTO case_documents
         (case_id,uploader_account_id,category,original_filename,storage_key,mime_type,size_bytes)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [caseId, scope.accountId, input.category, input.filename, storageKey, input.mimeType, buffer.length],
      );
      await tx.execute(
        "INSERT INTO audit_events (actor_account_id,action,target_type,target_id,details) VALUES (?, 'case.document.uploaded', 'case_document', ?, ?)",
        [scope.accountId, String(result.insertId), JSON.stringify({ caseId, category: input.category, sizeBytes: buffer.length })],
      );
      await tx.commit();
      return { id: result.insertId };
    } catch (error) {
      await tx.rollback();
      if (fileWritten) await unlink(join(this.storageDir, storageKey)).catch(() => undefined);
      throw error;
    } finally { tx.release(); }
  }

  async documents(caseId: number, scope: Scope) {
    return this.readCase(caseId,scope,async tx=>{
      const [rows] = await tx.execute<RowDataPacket[]>(
        `SELECT d.id,d.category,d.original_filename AS filename,d.mime_type AS mimeType,d.size_bytes AS sizeBytes,
         d.status,d.uploaded_at AS uploadedAt,a.full_name AS uploader
         FROM case_documents d JOIN accounts a ON a.id=d.uploader_account_id
         WHERE d.case_id=? ORDER BY d.uploaded_at DESC`,
        [caseId],
      );
      return rows;
    });
  }

  async downloadDocument(caseId: number, documentId: number, scope: Scope) {
    return this.readCase(caseId,scope,async tx=>{
      const [rows] = await tx.execute<RowDataPacket[]>(
        "SELECT storage_key AS storageKey,mime_type AS mimeType,original_filename AS filename FROM case_documents WHERE id=? AND case_id=? AND status='active'",
        [documentId, caseId],
      );
      if (!rows[0]) throw new NotFoundException("Document not found.");
      const buffer = await readFile(join(this.storageDir, rows[0].storageKey));
      await tx.execute(
        "INSERT INTO audit_events (actor_account_id,action,target_type,target_id,details) VALUES (?, 'case.document.downloaded', 'case_document', ?, ?)",
        [scope.accountId, String(documentId), JSON.stringify({ caseId })],
      );
      return { buffer, mimeType: rows[0].mimeType, filename: rows[0].filename };
    });
  }

  async addFollowup(caseId: number, input: any, scope: Scope) {
    const tx = await this.db.pool.getConnection();
    try {
      await tx.beginTransaction();
      await this.authorizedCase(tx, caseId, scope);
      if(scope.role==="staff" && input.ownerAccountId!==scope.accountId)throw new ForbiddenException();
      const [owner] = await tx.execute<RowDataPacket[]>(
        "SELECT id FROM accounts WHERE id=? AND active=TRUE",
        [input.ownerAccountId],
      );
      if (!owner[0]) throw new BadRequestException("Task owner must be an active account.");
      const [result] = await tx.execute<ResultSetHeader>(
        `INSERT INTO case_followups (case_id,title,due_at,due_date,priority,owner_account_id,note)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [caseId,input.title,input.dueAt ? new Date(input.dueAt) : null,input.dueDate ?? null,
         input.priority,input.ownerAccountId,input.note ?? null],
      );
      await tx.commit();
      return { id: result.insertId };
    } catch (error) { await tx.rollback(); throw error; } finally { tx.release(); }
  }

  async followups(caseId: number, scope: Scope) {
    return this.readCase(caseId,scope,async tx=>{
      const [rows] = await tx.execute<RowDataPacket[]>(
        `SELECT f.*,a.full_name AS owner FROM case_followups f JOIN accounts a ON a.id=f.owner_account_id
         WHERE f.case_id=? ORDER BY COALESCE(f.due_at,f.due_date) ASC`,
        [caseId],
      );
      return rows;
    });
  }

  async updateFollowup(caseId: number, followupId: number, input: {
    status: "open"|"completed"|"cancelled"|"rescheduled"; dueDate?: string; dueAt?: string; version: number;
  }, scope: Scope) {
    const tx = await this.db.pool.getConnection();
    try {
      await tx.beginTransaction();
      await this.authorizedCase(tx, caseId, scope);
      const [rows] = await tx.execute<RowDataPacket[]>(
        "SELECT id,version FROM case_followups WHERE id=? AND case_id=? FOR UPDATE",
        [followupId,caseId],
      );
      if (!rows[0]) throw new NotFoundException("Follow-up not found.");
      if (Number(rows[0].version) !== input.version) throw new ConflictException("This task changed. Reload it.");
      await tx.execute(
        `UPDATE case_followups SET status=?,due_at=?,due_date=?,version=version+1,updated_at=UTC_TIMESTAMP()
         WHERE id=?`,
        [input.status,input.dueAt ? new Date(input.dueAt) : null,input.dueDate ?? null,followupId],
      );
      await tx.execute(
        "INSERT INTO audit_events (actor_account_id,action,target_type,target_id,details) VALUES (?, 'case.follow-up.updated', 'follow-up', ?, ?)",
        [scope.accountId,String(followupId),JSON.stringify({ caseId,status:input.status,version:input.version+1 })],
      );
      await tx.commit();
      return { id: followupId, version: input.version + 1 };
    } catch (error) { await tx.rollback(); throw error; } finally { tx.release(); }
  }

  async addProposal(caseId: number, input: {
    type: "grace-period"|"revised-instalments"|"settlement"; title: string; amount?: number;
    proposedDate?: string; assumptions?: string; conditions?: string; terms?: string;
  }, scope: Scope) {
    const tx = await this.db.pool.getConnection();
    try {
      await tx.beginTransaction();
      await this.authorizedCase(tx, caseId, scope);
      const [insert] = await tx.execute<ResultSetHeader>(
        `INSERT INTO case_proposals (case_id,type,title,status,original_due_date)
         SELECT ?,?,?, 'draft',
                COALESCE((SELECT cc.notice_deadline FROM consultation_cases cc JOIN cases c ON c.consultation_id=cc.id WHERE c.id=?),
                         (SELECT cc.deadline FROM consultation_cases cc JOIN cases c ON c.consultation_id=cc.id WHERE c.id=?))
         WHERE EXISTS (SELECT 1 FROM cases WHERE id=? )`,
        [caseId,input.type,input.title,caseId,caseId,caseId],
      );
      const proposalId = insert.insertId;
      await tx.execute(
        `INSERT INTO case_proposal_versions
         (proposal_id,version,amount,proposed_date,assumptions,conditions,terms,created_by_account_id)
         VALUES (?,1,?,?,?,?,?,?)`,
        [proposalId,input.amount ?? null,input.proposedDate ?? null,input.assumptions ?? null,input.conditions ?? null,input.terms ?? null,scope.accountId],
      );
      await tx.execute(
        "INSERT INTO audit_events (actor_account_id,action,target_type,target_id,details) VALUES (?, 'proposal.created', 'proposal', ?, ?)",
        [scope.accountId,String(proposalId),JSON.stringify({ caseId,type:input.type,version:1 })],
      );
      await tx.commit();
      return { id: proposalId, version: 1 };
    } catch (error) { await tx.rollback(); throw error; } finally { tx.release(); }
  }

  async proposals(caseId: number, scope: Scope) {
    return this.readCase(caseId,scope,async tx=>{
      const [rows] = await tx.execute<RowDataPacket[]>(
        `SELECT p.*,v.id AS latestVersionId,v.version AS latestVersion,v.amount,v.proposed_date AS proposedDate,
                v.confirmed_date AS confirmedDate,v.assumptions,v.conditions,v.terms,v.client_approved_at AS clientApprovedAt
         FROM case_proposals p
         LEFT JOIN case_proposal_versions v ON v.proposal_id=p.id AND v.version=p.current_version
         WHERE p.case_id=? ORDER BY p.updated_at DESC`,
        [caseId],
      );
      return rows;
    });
  }

  async proposalMilestone(caseId: number, proposalId: number, input: {
    milestone: "client-approved"|"external-sent"|"developer-response"|"countered"|"conditionally-accepted"|"evidence-verified"|"formally-effective"|"declined"|"withdrawn";
    evidenceSummary?: string; communicationSummary?: string; confirmedDate?: string;
  }, scope: Scope) {
    const tx = await this.db.pool.getConnection();
    try {
      await tx.beginTransaction();
      await this.authorizedCase(tx, caseId, scope);
      const [proposalRows] = await tx.execute<RowDataPacket[]>(
        "SELECT id,current_version AS currentVersion,status FROM case_proposals WHERE id=? AND case_id=? FOR UPDATE",
        [proposalId,caseId],
      );
      if (!proposalRows[0]) throw new NotFoundException("Proposal not found.");
      const statusMap: Record<string,string> = {
        "client-approved":"awaiting-client-approval","external-sent":"sent-externally",
        "countered":"countered","conditionally-accepted":"conditionally-accepted",
        "evidence-verified":"conditionally-accepted","formally-effective":"formally-effective",
        "declined":"declined","withdrawn":"withdrawn","developer-response":"sent-externally",
      };
      await tx.execute(
        `INSERT INTO case_proposal_milestones
         (proposal_id,proposal_version_id,milestone,evidence_summary,communication_summary,actor_account_id)
         SELECT ?,id,?,?,?,? FROM case_proposal_versions WHERE proposal_id=? AND version=?`,
        [proposalId,input.milestone,input.evidenceSummary ?? null,input.communicationSummary ?? null,
         scope.accountId,proposalId,proposalRows[0].currentVersion],
      );
      if (input.confirmedDate && input.milestone === "formally-effective") {
        await tx.execute(
          "UPDATE case_proposal_versions SET confirmed_date=? WHERE proposal_id=? AND version=?",
          [input.confirmedDate,proposalId,proposalRows[0].currentVersion],
        );
        await tx.execute("UPDATE case_proposals SET effective_date=? WHERE id=?", [input.confirmedDate,proposalId]);
      }
      if (input.milestone === "client-approved") {
        await tx.execute(
          "UPDATE case_proposal_versions SET client_approved_at=UTC_TIMESTAMP(),approved_by_account_id=? WHERE proposal_id=? AND version=?",
          [scope.accountId,proposalId,proposalRows[0].currentVersion],
        );
      }
      await tx.execute("UPDATE case_proposals SET status=?,updated_at=UTC_TIMESTAMP() WHERE id=?", [statusMap[input.milestone],proposalId]);
      await tx.execute(
        "INSERT INTO audit_events (actor_account_id,action,target_type,target_id,details) VALUES (?, 'proposal.milestone', 'proposal', ?, ?)",
        [scope.accountId,String(proposalId),JSON.stringify({ caseId,milestone:input.milestone,version:proposalRows[0].currentVersion })],
      );
      await tx.commit();
      return { ok: true };
    } catch (error) { await tx.rollback(); throw error; } finally { tx.release(); }
  }

  async newProposalVersion(caseId: number, proposalId: number, input: {
    amount?: number; proposedDate?: string; assumptions?: string; conditions?: string; terms?: string;
  }, scope: Scope) {
    const tx = await this.db.pool.getConnection();
    try {
      await tx.beginTransaction();
      await this.authorizedCase(tx, caseId, scope);
      const [rows] = await tx.execute<RowDataPacket[]>(
        "SELECT id,current_version AS currentVersion,status FROM case_proposals WHERE id=? AND case_id=? FOR UPDATE",
        [proposalId,caseId],
      );
      if (!rows[0]) throw new NotFoundException("Proposal not found.");
      const nextVersion = Number(rows[0].currentVersion) + 1;
      await tx.execute(
        `INSERT INTO case_proposal_versions
         (proposal_id,version,amount,proposed_date,assumptions,conditions,terms,created_by_account_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [proposalId,nextVersion,input.amount ?? null,input.proposedDate ?? null,
         input.assumptions ?? null,input.conditions ?? null,input.terms ?? null,scope.accountId],
      );
      await tx.execute(
        "UPDATE case_proposals SET current_version=?,status='draft',updated_at=UTC_TIMESTAMP() WHERE id=?",
        [nextVersion,proposalId],
      );
      await tx.execute(
        "INSERT INTO audit_events (actor_account_id,action,target_type,target_id,details) VALUES (?, 'proposal.version.created', 'proposal', ?, ?)",
        [scope.accountId,String(proposalId),JSON.stringify({ caseId,version:nextVersion })],
      );
      await tx.commit();
      return { id: proposalId, version: nextVersion };
    } catch (error) { await tx.rollback(); throw error; } finally { tx.release(); }
  }
}
