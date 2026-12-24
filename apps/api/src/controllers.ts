import {
  Body, Controller, Get, Header, HttpCode, Param, Patch, Post, Query, Req,
  NotFoundException, ServiceUnavailableException, StreamableFile, UseGuards,
} from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import {
  consultationSchema, caseUpdateSchema, queueQuerySchema, staffCredentialsSchema,
  adminCaseUpdateSchema, accountCreateSchema, accountUpdateSchema,
  conversionSchema, noteSchema, documentSchema, followupSchema, followupUpdateSchema, proposalSchema,
  caseUpdateDetailsSchema,
} from "@propexit/contracts";
import { Cases } from "./cases";
import { Database } from "./database";
import { Roles, StaffAuth, StaffGuard, type StaffRequest } from "./staff";
import { validate } from "./validation";
import { Workspace } from "./workspace";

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
  constructor(private readonly auth: StaffAuth, private readonly cases: Cases, private readonly workspace: Workspace) {}

  @Get("me")
  @Header("Cache-Control","private, no-store")
  @UseGuards(StaffGuard)
  @Throttle({ default: { limit: 900, ttl: 60000 } })
  me(@Req() request:StaffRequest) {
    const {sub,role,name,email}=request.staff;
    return {sub,role,name,email};
  }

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

  @Get("cases/:reference/conversion")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  conversionSuggestions(@Param("reference") reference:string,@Req() request:StaffRequest) {
    return this.workspace.suggestions(reference,{role:request.staff.role,accountId:request.staff.accountId,name:request.staff.name});
  }

  @Post("cases/:reference/convert")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  convert(@Param("reference") reference:string,@Body() body:unknown,@Req() request:StaffRequest) {
    return this.workspace.convert(reference,validate(conversionSchema,body),{role:request.staff.role,accountId:request.staff.accountId,name:request.staff.name});
  }
}

@Controller("admin")
export class AdminController {
  constructor(private readonly auth: StaffAuth, private readonly cases: Cases, private readonly workspace: Workspace) {}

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

  @Get("consultations/:reference/conversion")
  @Header("Cache-Control","no-store")
  @Roles("admin")
  @UseGuards(StaffGuard)
  conversionSuggestions(@Param("reference") reference:string,@Req() request:StaffRequest) {
    return this.workspace.suggestions(reference,{role:"admin",accountId:request.staff.accountId,name:request.staff.name});
  }

  @Post("consultations/:reference/convert")
  @Header("Cache-Control","no-store")
  @Roles("admin")
  @UseGuards(StaffGuard)
  convert(@Param("reference") reference:string,@Body() body:unknown,@Req() request:StaffRequest) {
    return this.workspace.convert(reference,validate(conversionSchema,body),{role:"admin",accountId:request.staff.accountId,name:request.staff.name});
  }
}

@Controller("cases")
export class CaseController {
  constructor(private readonly workspace: Workspace) {}

  private scope(request: StaffRequest) {
    return { role: request.staff.role, accountId: request.staff.accountId, name: request.staff.name };
  }

  @Get()
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  list(@Req() request: StaffRequest) { return this.workspace.listCases(this.scope(request)); }

  @Get(":id")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  get(@Param("id") id: string,@Req() request: StaffRequest) {
    if (!/^\d+$/.test(id)) throw new NotFoundException("Case not found.");
    return this.workspace.getCase(Number(id),this.scope(request));
  }

  @Patch(":id")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  update(@Param("id") id:string,@Body() body:unknown,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)) throw new NotFoundException("Case not found.");
    return this.workspace.updateCase(Number(id),validate(caseUpdateDetailsSchema,body),this.scope(request));
  }

  @Post(":id/notes")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  addNote(@Param("id") id:string,@Body() body:unknown,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)) throw new NotFoundException("Case not found.");
    const input=validate(noteSchema,body);
    return this.workspace.addNote(Number(id),input.body,this.scope(request));
  }

  @Get(":id/activity")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  activity(@Param("id") id:string,@Req() request:StaffRequest){
    if(!/^\d+$/.test(id))throw new NotFoundException();
    return this.workspace.activity(Number(id),this.scope(request))
  }

  @Get(":id/notes")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  notes(@Param("id") id:string,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)) throw new NotFoundException("Case not found.");
    return this.workspace.notes(Number(id),this.scope(request));
  }

  @Post(":id/documents")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  upload(@Param("id") id:string,@Body() body:unknown,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)) throw new NotFoundException("Case not found.");
    return this.workspace.addDocument(Number(id),validate(documentSchema,body),this.scope(request));
  }

  @Get(":id/documents")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  documents(@Param("id") id:string,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)) throw new NotFoundException("Case not found.");
    return this.workspace.documents(Number(id),this.scope(request));
  }

  @Get(":id/documents/:documentId")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  async download(@Param("id") id:string,@Param("documentId") documentId:string,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)||!/^\d+$/.test(documentId)) throw new NotFoundException("Document not found.");
    const result=await this.workspace.downloadDocument(Number(id),Number(documentId),this.scope(request));
    return new StreamableFile(result.buffer,{type:result.mimeType,disposition:`inline; filename="${result.filename.replace(/["\r\n]/g,"_")}"`});
  }

  @Post(":id/follow-ups")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  addFollowup(@Param("id") id:string,@Body() body:unknown,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)) throw new NotFoundException("Case not found.");
    return this.workspace.addFollowup(Number(id),validate(followupSchema,body),this.scope(request));
  }

  @Get(":id/follow-ups")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  followups(@Param("id") id:string,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)) throw new NotFoundException("Case not found.");
    return this.workspace.followups(Number(id),this.scope(request));
  }

  @Patch(":id/follow-ups/:followupId")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  updateFollowup(@Param("id") id:string,@Param("followupId") followupId:string,@Body() body:unknown,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)||!/^\d+$/.test(followupId)) throw new NotFoundException("Follow-up not found.");
    return this.workspace.updateFollowup(Number(id),Number(followupId),validate(followupUpdateSchema,body),this.scope(request));
  }

  @Post(":id/proposals")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  addProposal(@Param("id") id:string,@Body() body:unknown,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)) throw new NotFoundException("Case not found.");
    return this.workspace.addProposal(Number(id),validate(proposalSchema,body),this.scope(request));
  }

  @Get(":id/proposals")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  proposals(@Param("id") id:string,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)) throw new NotFoundException("Case not found.");
    return this.workspace.proposals(Number(id),this.scope(request));
  }

  @Post(":id/proposals/:proposalId/milestones")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  proposalMilestone(@Param("id") id:string,@Param("proposalId") proposalId:string,@Body() body:any,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)||!/^\d+$/.test(proposalId)) throw new NotFoundException("Proposal not found.");
    return this.workspace.proposalMilestone(Number(id),Number(proposalId),body,this.scope(request));
  }

  @Post(":id/proposals/:proposalId/versions")
  @Header("Cache-Control","no-store")
  @UseGuards(StaffGuard)
  newProposalVersion(@Param("id") id:string,@Param("proposalId") proposalId:string,@Body() body:unknown,@Req() request:StaffRequest) {
    if (!/^\d+$/.test(id)||!/^\d+$/.test(proposalId)) throw new NotFoundException("Proposal not found.");
    return this.workspace.newProposalVersion(Number(id),Number(proposalId),validate(proposalSchema.omit({type:true,title:true}),body),this.scope(request));
  }
}
