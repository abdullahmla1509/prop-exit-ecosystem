import {
  Body, Controller, Get, Header, HttpCode, Param, Patch, Post, Query, Req,
  NotFoundException, ServiceUnavailableException, UseGuards,
} from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import {
  consultationSchema, caseUpdateSchema, queueQuerySchema, staffCredentialsSchema,
  adminCaseUpdateSchema, accountCreateSchema, accountUpdateSchema,
} from "@propexit/contracts";
import { Cases } from "./cases";
import { Database } from "./database";
import { Roles, StaffAuth, StaffGuard, type StaffRequest } from "./staff";
import { validate } from "./validation";

@Controller("health")
export class HealthController {
  constructor(private readonly db: Database) {}

  @Get()
  @Header("Cache-Control", "no-store")
  async get() {
    try {
      await this.db.pool.query("SELECT id FROM consultation_cases LIMIT 1");
      return { status: "ok" };
    } catch {
      throw new ServiceUnavailableException("The case store is not ready.");
    }
  }
}

@Controller("consultations")
export class ConsultationController {
  constructor(private readonly cases: Cases) {}

  @Post()
  @Header("Cache-Control", "no-store")
  @Throttle({ default: { limit: 16, ttl: 60_000 } })
  submit(@Body() body: unknown) {
    return this.cases.create(validate(consultationSchema, body));
  }
}

@Controller("staff")
export class StaffController {
  constructor(private readonly auth: StaffAuth, private readonly cases: Cases) {}

  @Post("session")
  @HttpCode(200)
  @Header("Cache-Control", "no-store")
  @Throttle({ default: { limit: 8, ttl: 60_000 } })
  signIn(@Body() body: unknown) {
    const { email, password } = validate(staffCredentialsSchema, body);
    return this.auth.signIn(email, password);
  }

  @Get("cases")
  @Header("Cache-Control", "no-store")
  @UseGuards(StaffGuard)
  list(@Query() query: unknown, @Req() request: StaffRequest) {
    return this.cases.list(validate(queueQuerySchema, query), {
      role: request.staff.role, accountId: request.staff.accountId,
    });
  }

  @Get("summary")
  @Header("Cache-Control", "no-store")
  @UseGuards(StaffGuard)
  summary(@Req() request: StaffRequest) {
    return this.cases.summary({ role: request.staff.role, accountId: request.staff.accountId });
  }

  @Get("cases/:reference")
  @Header("Cache-Control", "no-store")
  @UseGuards(StaffGuard)
  get(@Param("reference") reference: string, @Req() request: StaffRequest) {
    return this.cases.get(reference, { role: request.staff.role, accountId: request.staff.accountId });
  }

  @Patch("cases/:reference")
  @Header("Cache-Control", "no-store")
  @UseGuards(StaffGuard)
  update(@Param("reference") reference: string, @Body() body: unknown, @Req() request: StaffRequest) {
    return this.cases.update(reference, validate(caseUpdateSchema, body), {
      accountId: request.staff.accountId, name: request.staff.name, role: request.staff.role,
    });
  }
}

@Controller("admin")
export class AdminController {
  constructor(private readonly auth: StaffAuth, private readonly cases: Cases) {}

  @Get("summary")
  @Header("Cache-Control", "no-store")
  @Roles("admin")
  @UseGuards(StaffGuard)
  summary() {
    return this.cases.summary({ role: "admin", accountId: 0 });
  }

  @Get("cases")
  @Header("Cache-Control", "no-store")
  @Roles("admin")
  @UseGuards(StaffGuard)
  list(@Query() query: unknown) {
    return this.cases.list(validate(queueQuerySchema, query), { role: "admin", accountId: 0 });
  }

  @Get("cases/:reference")
  @Header("Cache-Control", "no-store")
  @Roles("admin")
  @UseGuards(StaffGuard)
  get(@Param("reference") reference: string) {
    return this.cases.get(reference, { role: "admin", accountId: 0 });
  }

  @Patch("cases/:reference")
  @Header("Cache-Control", "no-store")
  @Roles("admin")
  @UseGuards(StaffGuard)
  update(@Param("reference") reference: string, @Body() body: unknown, @Req() request: StaffRequest) {
    return this.cases.adminUpdate(reference, validate(adminCaseUpdateSchema, body), {
      accountId: request.staff.accountId, name: request.staff.name,
    });
  }

  @Get("users")
  @Header("Cache-Control", "no-store")
  @Roles("admin")
  @UseGuards(StaffGuard)
  users() {
    return this.auth.listAccounts();
  }

  @Post("users")
  @HttpCode(200)
  @Header("Cache-Control", "no-store")
  @Roles("admin")
  @UseGuards(StaffGuard)
  async createUser(@Body() body: unknown, @Req() request: StaffRequest) {
    const input = validate(accountCreateSchema, body);
    const created = await this.auth.createAccount(input, request.staff.accountId);
    return { ok: true, id: created.id };
  }

  @Patch("users/:id")
  @Header("Cache-Control", "no-store")
  @Roles("admin")
  @UseGuards(StaffGuard)
  updateUser(@Param("id") id: string, @Body() body: unknown, @Req() request: StaffRequest) {
    if (!/^\d+$/.test(id)) throw new NotFoundException("Account not found.");
    return this.auth.updateAccount(Number(id), validate(accountUpdateSchema, body), request.staff.accountId);
  }

  @Get("audit")
  @Header("Cache-Control", "no-store")
  @Roles("admin")
  @UseGuards(StaffGuard)
  audit(@Query("page") page: unknown) {
    const current = typeof page === "string" && /^\d+$/.test(page) ? Math.max(1, Number(page)) : 1;
    return this.cases.audit(current);
  }
}
