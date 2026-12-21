import {
  Body, Controller, Get, Header, HttpCode, Param, Patch, Post, Query, Req,
  ServiceUnavailableException, UseGuards,
} from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import { consultationSchema, caseUpdateSchema, queueQuerySchema, staffCredentialsSchema } from "@propexit/contracts";
import { Cases } from "./cases";
import { Database } from "./database";
import { StaffAuth, StaffGuard, type StaffRequest } from "./staff";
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
  list(@Query() query: unknown) {
    return this.cases.list(validate(queueQuerySchema, query));
  }

  @Get("cases/:reference")
  @Header("Cache-Control", "no-store")
  @UseGuards(StaffGuard)
  get(@Param("reference") reference: string) {
    return this.cases.get(reference);
  }

  @Patch("cases/:reference")
  @Header("Cache-Control", "no-store")
  @UseGuards(StaffGuard)
  update(@Param("reference") reference: string, @Body() body: unknown, @Req() request: StaffRequest) {
    return this.cases.update(reference, validate(caseUpdateSchema, body), request.staff.sub);
  }
}
