import {
  CanActivate, ExecutionContext, ForbiddenException, Injectable,
  SetMetadata, UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { compare, hashSync } from "bcryptjs";
import type { Request } from "express";
import type { RowDataPacket } from "mysql2";
import { Database } from "./database";

const tokenIssuer = "propexit";
const tokenAudience = "propexit-workspaces";
const ttlSeconds = 60 * 60;

export type AccountRole = "admin" | "staff";
export interface AccountClaims {
  sub: string;
  role: AccountRole;
  name: string;
  email: string;
}
export interface StaffRequest extends Request { staff: AccountClaims & { accountId: number } }

export const Roles = (...roles: AccountRole[]) => SetMetadata("propexit_roles", roles);

export interface NamedAccount {
  id: number;
  email: string;
  fullName: string;
  role: AccountRole;
  active: boolean;
  createdAt: string;
}

@Injectable()
export class StaffAuth {
  constructor(private readonly jwt: JwtService, private readonly db: Database) {}

  private async provisionFirstAdmin() {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    const fullName = process.env.ADMIN_FULL_NAME?.trim() || "PropExit Administrator";
    if (!email || !password || password.length < 16 || Buffer.byteLength(password) > 72) return;
    const [rows] = await this.db.pool.execute<RowDataPacket[]>("SELECT id FROM accounts LIMIT 1");
    if (rows.length) return;
    await this.db.pool.execute(
      "INSERT INTO accounts (email, full_name, password_hash, role, active) VALUES (?, ?, ?, 'admin', TRUE)",
      [email, fullName, hashSync(password, 12)],
    );
  }

  async linkLegacyAssignments() {
    await this.db.pool.execute(`
      UPDATE consultation_cases c
      JOIN accounts a ON LOWER(c.legacy_assignee) = a.email
      SET c.assignee_account_id = a.id, c.assignee = a.full_name
      WHERE c.assignee_account_id IS NULL AND c.legacy_assignee IS NOT NULL
    `);
  }

  async signIn(email: string, password: string) {
    await this.provisionFirstAdmin();
    await this.linkLegacyAssignments();
    if (Buffer.byteLength(password) > 72) throw new UnauthorizedException("The email or password was not recognized.");
    const [rows] = await this.db.pool.execute<RowDataPacket[]>(
      "SELECT id, email, full_name AS fullName, password_hash AS passwordHash, role, active FROM accounts WHERE email = ?",
      [email.toLowerCase()],
    );
    const account = rows[0];
    if (!account || !account.active || !await compare(password, account.passwordHash)) {
      throw new UnauthorizedException("The email or password was not recognized.");
    }
    const claims: AccountClaims = {
      sub: String(account.id), role: account.role, name: account.fullName, email: account.email,
    };
    return {
      token: await this.jwt.signAsync(claims, {
        algorithm: "HS256", issuer: tokenIssuer, audience: tokenAudience, expiresIn: ttlSeconds,
      }),
      expiresIn: ttlSeconds,
      role: account.role,
      name: account.fullName,
    };
  }

  async authenticate(token: string): Promise<StaffRequest["staff"]> {
    try {
      const claims = await this.jwt.verifyAsync<AccountClaims>(token, {
        algorithms: ["HS256"], issuer: tokenIssuer, audience: tokenAudience,
      });
      const [rows] = await this.db.pool.execute<RowDataPacket[]>(
        "SELECT id, email, full_name AS fullName, role, active FROM accounts WHERE id = ?",
        [Number(claims.sub)],
      );
      const account = rows[0];
      if (!account || !account.active) throw new Error();
      return {
        sub: String(account.id), accountId: Number(account.id), role: account.role,
        name: account.fullName, email: account.email,
      };
    } catch {
      throw new UnauthorizedException("Sign in to continue.");
    }
  }

  async listAccounts(): Promise<NamedAccount[]> {
    const [rows] = await this.db.pool.execute<RowDataPacket[]>(
      "SELECT id, email, full_name AS fullName, role, active, created_at AS createdAt FROM accounts ORDER BY full_name",
    );
    return rows as NamedAccount[];
  }

  async createAccount(input: { email: string; fullName: string; password: string; role: AccountRole }, actorId: number) {
    const [result] = await this.db.pool.execute(
      "INSERT INTO accounts (email, full_name, password_hash, role, active) VALUES (?, ?, ?, ?, TRUE)",
      [input.email.toLowerCase(), input.fullName, hashSync(input.password, 12), input.role],
    );
    await this.db.pool.execute(
      "INSERT INTO audit_events (actor_account_id, action, target_type, target_id, details) VALUES (?, 'account.created', 'account', ?, ?)",
      [actorId, String((result as { insertId: number }).insertId), JSON.stringify({ role: input.role, active: true })],
    );
    return { id: (result as { insertId: number }).insertId };
  }

  async updateAccount(id: number, input: { fullName?: string; role?: AccountRole; active?: boolean }, actorId: number) {
    const [rows] = await this.db.pool.execute<RowDataPacket[]>(
      "SELECT id, role, active FROM accounts WHERE id = ?", [id],
    );
    const current = rows[0];
    if (!current) throw new UnauthorizedException("Account not found.");
    if (current.role === "admin" && current.active && input.active === false) {
      const [admins] = await this.db.pool.execute<RowDataPacket[]>(
        "SELECT COUNT(*) AS total FROM accounts WHERE role = 'admin' AND active = TRUE",
      );
      if (Number(admins[0].total) <= 1) throw new ForbiddenException("The last active administrator cannot be disabled.");
    }
    if (current.role === "admin" && input.role === "staff") {
      const [admins] = await this.db.pool.execute<RowDataPacket[]>(
        "SELECT COUNT(*) AS total FROM accounts WHERE role = 'admin' AND active = TRUE",
      );
      if (Number(admins[0].total) <= 1) throw new ForbiddenException("The last active administrator cannot lose the admin role.");
    }
    await this.db.pool.execute(
      "UPDATE accounts SET full_name = COALESCE(?, full_name), role = COALESCE(?, role), active = COALESCE(?, active), updated_at = UTC_TIMESTAMP() WHERE id = ?",
      [input.fullName ?? null, input.role ?? null, input.active ?? null, id],
    );
    await this.db.pool.execute(
      "INSERT INTO audit_events (actor_account_id, action, target_type, target_id, details) VALUES (?, ?, 'account', ?, ?)",
      [actorId, "account.updated", String(id), JSON.stringify({ role: input.role ?? null, active: input.active ?? null })],
    );
  }
}

@Injectable()
export class StaffGuard implements CanActivate {
  constructor(private readonly auth: StaffAuth) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<StaffRequest>();
    const token = request.headers.authorization?.match(/^Bearer ([^ ]+)$/i)?.[1];
    if (!token) throw new UnauthorizedException("Sign in to continue.");
    request.staff = await this.auth.authenticate(token);
    const required = Reflect.getMetadata("propexit_roles", context.getHandler()) as AccountRole[] | undefined;
    if (required?.length && !required.includes(request.staff.role)) {
      throw new ForbiddenException("You do not have permission for this action.");
    }
    return true;
  }
}
