const assert = require("node:assert/strict");
const { test, before, after } = require("node:test");
const { randomUUID } = require("node:crypto");
const { Test } = require("@nestjs/testing");
const { UnauthorizedException } = require("@nestjs/common");
const { consultationSchema } = require("@propexit/contracts");
const { initialPriority } = require("../dist/triage");

const request = {
  requestId: randomUUID(),
  service: "purchase",
  fullName: "Sample Client",
  email: "sample@example.test",
  propertyStage: "unsure",
  transactionStage: "exploring",
  privacyAcknowledged: true,
};

test("transaction intake accepts the relevant fields and rejects developer-only fields", () => {
  assert.equal(consultationSchema.safeParse(request).success, true);
  assert.equal(consultationSchema.safeParse({ ...request, paymentStatus: "overdue" }).success, false);
  assert.equal(consultationSchema.safeParse({ ...request, deadline: "2026-02-30" }).success, false);
  assert.equal(consultationSchema.safeParse({ ...request, privacyAcknowledged: false }).success, false);
});

test("notice, overdue and Dubai calendar deadlines create urgent triage", () => {
  const now = Date.parse("2026-12-21T21:00:00Z"); // 22 December in Dubai
  assert.equal(initialPriority({ ...request, deadline: "2026-12-25" }, now).priority, "urgent");
  assert.equal(initialPriority({ ...request, deadline: "2026-12-26" }, now).priority, "routine");
  const pay = { ...request, service: "grace-period", propertyStage: undefined, transactionStage: undefined,
    paymentStatus: "upcoming", noticeReceived: "yes" };
  assert.equal(consultationSchema.safeParse(pay).success, true);
  assert.equal(initialPriority(pay, now).priority, "urgent");
  assert.equal(initialPriority({ ...pay, noticeReceived: "no", paymentStatus: "overdue" }, now).priority, "urgent");
});

let app;
let base;
let writes = 0;
const email = "staff@example.test";
const password = randomUUID();

before(async () => {
  process.env.STAFF_EMAIL = email;
  process.env.STAFF_PASSWORD = password;
  process.env.STAFF_JWT_SECRET = randomUUID() + randomUUID();
  const { AppModule } = require("../dist/app");
  const { Cases } = require("../dist/cases");
  const { Database } = require("../dist/database");
  const { StaffAuth } = require("../dist/staff");
  const token = "test-session";
  const module = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(Cases)
    .useValue({
      create() { writes++; return { reference: "PX-01234567890123456789" }; },
      list() { return { cases: [], total: 0, page: 1, pageSize: 20 }; },
    })
    .overrideProvider(Database)
    .useValue({ pool: { query() {} } })
    .overrideProvider(StaffAuth)
    .useValue({
      signIn(signInEmail, signInPassword) {
        if (signInEmail !== email || signInPassword !== password) {
          throw new UnauthorizedException("The email or password was not recognized.");
        }
        return { token, expiresIn: 3600, role: "staff", name: "Test Staff" };
      },
      authenticate(value) {
        if (value !== token) {
          throw new UnauthorizedException("Sign in to continue.");
        }
        return { sub: "1", accountId: 1, role: "staff", name: "Test Staff", email };
      },
      listAccounts() { return []; },
    })
    .compile();
  app = module.createNestApplication({ logger: false });
  app.setGlobalPrefix("v1");
  await app.listen(0, "127.0.0.1");
  base = (await app.getUrl()) + "/v1";
});

after(async () => { if (app) await app.close(); });

const post = (path, data) => fetch(base + path, {
  method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data),
});

test("public intake exposes only a reference and rejects unrelated fields", async () => {
  const rejected = await post("/consultations", { ...request, assignee: email });
  assert.equal(rejected.status, 400);
  assert.equal(writes, 0);
  const accepted = await post("/consultations", request);
  assert.equal(accepted.status, 201);
  assert.deepEqual(Object.keys(await accepted.json()), ["reference"]);
  assert.equal(writes, 1);
});

test("the staff queue rejects anonymous access and accepts the signed staff session", async () => {
  const anonymous = await fetch(base + "/staff/cases");
  assert.equal(anonymous.status, 401);
  const rejected = await post("/staff/session", { email, password: "incorrect" });
  assert.equal(rejected.status, 401);
  const auth = await post("/staff/session", { email, password });
  assert.equal(auth.status, 200);
  const { token } = await auth.json();
  const authorized = await fetch(base + "/staff/cases", { headers: { authorization: "Bearer " + token } });
  assert.equal(authorized.status, 200);
  assert.equal(authorized.headers.get("cache-control"), "no-store");
});
