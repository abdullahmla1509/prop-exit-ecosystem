// Run only against a disposable local server with CREATE DATABASE privileges.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const mysql = require("mysql2/promise");
const { randomUUID } = require("node:crypto");
const { spawn } = require("node:child_process");
const { setTimeout: wait } = require("node:timers/promises");
const host = "127.0.0.1",
  base = "http://127.0.0.1:39100",
  api = "http://127.0.0.1:39101/v1";
const guide = "/guides/request-developer-grace-period",
  article = "/articles/record-developer-payment-notice",
  service = "/services/developer-grace-period";
const children = [];
async function start(script, args, env, url) {
  const child = spawn(process.execPath, [script, ...args], {
    stdio: "inherit",
    windowsHide: true,
    env: { ...process.env, ...env },
  });
  children.push(child);
  for (let i = 0; i < 80; i++) {
    await wait(250);
    if (child.exitCode !== null) throw Error("Server failed");
    if (
      await fetch(url).then(
        (r) => r.ok,
        () => false,
      )
    )
      return child;
  }
  throw Error("Timeout");
}
async function run() {
  const port = Number(process.env.PILOT_TEST_PORT);
  assert(port > 0 && port !== 3308);
  const schema = "fixture_" + randomUUID().replaceAll("-", "");
  const db = await mysql.createConnection({
    host,
    port,
    user: "root",
    password: process.env.PILOT_TEST_PASSWORD || "",
    multipleStatements: true,
  });
  let browser;
  const account = "pe_" + randomUUID().replaceAll("-", "").slice(0, 20);
  const dbPassword = randomUUID();
  const principal = "'" + account + "'@'%'";
  let created = false;
  try {
    await db.query("CREATE DATABASE " + schema + " CHARACTER SET utf8mb4");
    await db.query("USE " + schema);
    const migrate = (file) =>
      db.query(fs.readFileSync("db/migrations/" + file, "utf8"));
    const migrations = fs
      .readdirSync("db/migrations")
      .filter((n) => n.endsWith(".sql"))
      .sort();
    for (const file of migrations.slice(0, 4)) await migrate(file);
    const password = randomUUID();
    await db.execute(
      "INSERT INTO accounts(email,full_name,password_hash,role) VALUES('fixture@example.com','Fixture',?,'staff')",
      [require("bcryptjs").hashSync(password, 4)],
    );
    await migrate(migrations[4]);
    await migrate(migrations[5]);
    await migrate(migrations[5]);
    await migrate(migrations[4]);
    await migrate(migrations[6]);
    await db.query("CREATE USER " + principal + " IDENTIFIED BY ?", [
      dbPassword,
    ]);
    created = true;
    for (const grant of fs
      .readFileSync("db/migrate.sh", "utf8")
      .split(/\r?\n/)
      .filter((line) => line.startsWith("GRANT "))) {
      await db.query(
        grant
          .replace("propexit.", schema + ".")
          .replace("'propexit'@'%'", principal),
      );
    }
    const server = await start(
      "apps/api/dist/main.js",
      [],
      {
        API_BIND_HOST: host,
        DB_HOST: host,
        DB_PORT: String(port),
        DB_NAME: schema,
        DB_USER: account,
        DB_PASSWORD: dbPassword,
        STAFF_JWT_SECRET: randomUUID() + randomUUID(),
        PORT: "39101",
        ADMIN_EMAIL: "",
      },
      api + "/health",
    );
    const dir = "apps/web/.next/standalone/apps/web/";
    for (const p of ["public", ".next/static"])
      fs.cpSync("apps/web/" + p, dir + p, { recursive: true });
    await start(
      dir + "server.js",
      [],
      { HOSTNAME: host, PORT: "39100", API_INTERNAL_URL: api },
      base + "/about",
    );
    const login = await fetch(api + "/staff/session", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "fixture@example.com", password }),
    });
    assert.equal(login.status, 200);
    const { token } = await login.json();
    const edit = (id, data) =>
      fetch(api + "/editorial/" + id, {
        headers: {
          authorization: "Bearer " + token,
          "content-type": "application/json",
        },
        method: data ? "POST" : "GET",
        body: JSON.stringify(data),
      });
    assert.equal((await fetch(api + "/editorial/notice")).status, 401);
    assert.equal((await edit("notice")).status, 403);
    assert.equal((await edit("section/guides", {})).status, 403);
    assert.equal((await edit("section/articles")).status, 403);
    assert.equal(
      (await fetch(api + "/editorial/section/articles", { method: "POST" }))
        .status,
      401,
    );
    assert.equal((await edit("images/upload",{})).status,403)
    await db.query("INSERT INTO editorial_editors VALUES(1)");
    const preview = async (id = "notice") => (await edit(id)).json();
    const check = async (path, status = 200, method = "GET") => {
      const tick = performance.now();
      const res = await fetch(base + path, { method, redirect: "manual" });
      const elapsed = Math.round(performance.now() - tick);
      const html = await res.text();
      if (path === article && status === 200 && method === "GET")
        console.log(
          "Article header ms",
          elapsed,
          "decoded bytes",
          Buffer.byteLength(html),
        );
      if ([guide, article, "/articles", "/sitemap.xml", service].includes(path))
        assert.match(res.headers.get("cache-control") || "", /no-store/, path);
      assert.equal(res.status, status, path + " " + html.slice(0, 110));
      if (status !== 200)
        assert.match(res.headers.get("cache-control") || "", /no-store/);
      if (status === 503) assert.equal(res.headers.get("retry-after"), "60");
      return html;
    };
    const surfaces = async (path, visible, links = true) => {
      for (const p of ["/articles", "/sitemap.xml", "/", service, guide]) {
        const html = await check(p);
        assert.equal(
          html.includes(path),
          visible && (links || p === "/articles" || p === "/sitemap.xml"),
          p + " -> " + path,
        );
      }
    };
    let { copy } = await preview();
    copy.displayDate = "2020-02-29";
    copy.featured = true;
    const write = async (action, extra = {}, id = "notice") => {
      const { version } = await preview(id);
      const res = await edit(id, {
        version,
        action,
        approved: true,
        copy: id === "notice" ? copy : undefined,
        ...extra,
      });
      assert.equal(res.status, 201, await res.text());
    };
    await write("save");
    assert.equal((await preview()).firstRelease, null);
    await check(article, 404);
    await check(article, 404, "HEAD");
    assert.equal(
      (
        await edit("notice", {
          version: 1,
          action: "publish",
          approved: true,
          copy: { ...copy, title: "<script>" },
        })
      ).status,
      400,
    );
    const denied = await fetch(base + "/staff/editorial/notice", {
      redirect: "manual",
    });
    assert.ok([303, 307].includes(denied.status));
    assert.match(denied.headers.get("x-robots-tag") || "", /noindex/);
    assert.match(await check(guide), /dubailand.gov.ae/);
    await surfaces(article, false);
    const release = { version: 1, copy, action: "publish", approved: true };
    const results = await Promise.all([
      edit("notice", release),
      edit("notice", release),
    ]);
    assert.deepEqual(results.map((r) => r.status).sort(), [201, 409]);
    const live = await preview();
    assert.ok(live.firstRelease && !live.firstRelease.startsWith("2020"));
    assert.equal(live.history[0].operation, "publish");
    const html = await check(article);
    assert.match(html, /"datePublished":"2020-02-29"/);
    assert.match(html, /<time[^>]*>2020-02-29/);
    assert.equal(html.match(/<h1[ >]/g)?.length, 1);
    assert.match(html.split("</head>")[0], /rel="canonical"/);
    await check(article, 200, "HEAD");
    await surfaces(article, true);
    console.log("Publication verified");
    if (process.env.PILOT_PLAYWRIGHT) {
      browser = await require(process.env.PILOT_PLAYWRIGHT).chromium.launch({
        channel: "msedge",
        headless: true,
      });
      const page = await browser.newPage({
        javaScriptEnabled: false,
        viewport: { width: 390, height: 840 },
      });
      await page.goto(base + guide);
      await page
        .locator('a[href="' + article + '"]')
        .first()
        .click();
      await page.reload();
      assert.equal(await page.locator("h1").count(), 1);
      await page.goBack();
      await page
        .locator('a[href="' + service + '"]')
        .first()
        .click();
      await page
        .locator('a[href="/consultation?service=grace-period"]')
        .first()
        .click();
      assert.equal(
        await page.locator('form[action="/consultation-submit"]').count(),
        1,
      );
      await page.goBack();
      await page.goForward();
      const editor = await browser.newPage();
      await editor
        .context()
        .addCookies([{ name: "propexit_staff", value: token, url: base }]);
      await editor.goto(base + "/staff/editorial/notice");
      await editor
        .getByLabel("Headline", { exact: true })
        .waitFor({ timeout: 5000 });
      await editor
        .getByLabel("Headline", { exact: true })
        .fill("Private browser preview");
      await editor.getByRole("button", { name: "Save and preview" }).click();
      await editor
        .getByRole("heading", {
          name: /Private preview .*Private browser preview/,
        })
        .waitFor({ timeout: 10000 });
      assert.ok(!(await check(article)).includes("Private browser preview"));
      console.log("Mobile no-script navigation and editor verified");
    }
    copy.title = "Private fixture edit";
    await write("save");
    assert.ok(!(await check(article)).includes(copy.title));
    copy.related = [];
    copy.service = false;
    copy.featured = false;
    await write("publish");
    await surfaces(article, true, false);
    assert.match(await check(article), /"dateModified":/);
    copy.slug = "changed-notice";
    const moved = "/articles/" + copy.slug;
    await write("publish");
    await check(article, 308, "HEAD");
    await check(article, 308);
    assert.equal(
      new URL(
        (
          await fetch(base + article + "?utm_source=test", {
            redirect: "manual",
          })
        ).headers.get("location"),
        base,
      ).href,
      base + moved + "?utm_source=test",
    );
    const historical = await edit("section/articles", {
      key: randomUUID(),
      copy: {
        ...copy,
        slug: "record-developer-payment-notice",
        markdown: "Test alias",
        sections: [],
        sources: [],
      },
    });
    assert.equal(historical.status, 409);
    await write("withdraw");
    await check(article, 404);
    await check(moved, 404);
    await surfaces(moved, false);
    const dubai = (ms) =>
      new Date(Date.now() + 14400000 + ms).toISOString().slice(0, -1);
    copy.service = true;
    copy.featured = true;
    copy.related = ["grace"];
    await write("schedule", { start: dubai(1700), end: dubai(6000) });
    await check(moved, 404);
    await wait(1900);
    await check(moved);
    await surfaces(moved, true);
    await wait(4300);
    await check(moved, 404);
    await surfaces(moved, false);
    if (browser)
      await require("./editorial-forms.cjs")({
        browser,
        token,
        base,
        check,
        preview,
        edit,
      });
    const g = (await preview("grace")).copy;
    g.sources[0].label = "Check the Dubai project record";
    await write("publish", { copy: g }, "grace");
    assert.match(await check(guide), /Check the Dubai project record/);
    await write("withdraw", {}, "grace");
    await migrate(migrations[4]);
    await check(guide, 404);
    for (const p of ["/", "/guides", service, "/sitemap.xml"])
      assert.ok(!(await check(p)).includes(guide));
    for (const p of ["/", "/consultation"]) {
      assert.match(await check(p), /action="\/consultation-submit"/);
      const data = new URLSearchParams({
        requestId: randomUUID(),
        fullName: "Fixture",
        email: "fixture@example.com",
        service: "grace-period",
        paymentStatus: "upcoming",
        noticeReceived: "no",
      });
      const send = () =>
        fetch(base + "/consultation-submit", {
          method: "POST",
          headers: { accept: "application/json" },
          body: data,
        });
      assert.equal((await send()).status, 400);
      data.set("privacyAcknowledged", "on");
      const first = await (await send()).json();
      assert.ok(first.reference);
      assert.equal((await (await send()).json()).reference, first.reference);
    }
    assert.equal(
      (await db.query("SELECT COUNT(*) n FROM consultation_cases"))[0][0].n,
      2,
    );
    const [[fixture]] = await db.query(
      "SELECT reference FROM consultation_cases LIMIT 1",
    );
    const consultation = () =>
      fetch(api + "/staff/cases/" + fixture.reference, {
        headers: { authorization: "Bearer " + token },
      });
    assert.ok([403, 404].includes((await consultation()).status));
    await db.execute(
      "UPDATE consultation_cases SET assignee_account_id=1 WHERE reference=?",
      [fixture.reference],
    );
    assert.equal((await consultation()).status, 200);
    await db.query("DELETE FROM editorial_editors WHERE account_id=1");
    assert.equal((await edit("notice")).status, 403);
    await db.query("INSERT INTO editorial_editors VALUES(1)");
    for (let i = 1; i <= 25; i++) {
      const id = "article-" + i;
      const entry = {
        ...copy,
        markdown: "An additional fixture.",
        sections: [],
        sources: [],
        slug: id,
        title: "Fixture " + i,
        featured: false,
        service: false,
        related: [],
      };
      await db.execute("INSERT INTO editorial_items(id,draft) VALUES(?,?)", [
        id,
        JSON.stringify(entry),
      ]);
      await write("publish", { copy: entry }, id);
    }
    assert.match(await check("/articles"), /href="\/articles\?page=2"/);
    assert.match(await check("/articles?page=2"), /Previous articles/);
    await check("/articles?page=3");
    await check("/articles?page=4", 404);
    assert.match(await check("/sitemap.xml"), /articles\?page=2/);
    server.kill();
    await wait(500);
    for (const p of [guide, moved, "/articles", "/sitemap.xml"])
      for (const m of ["HEAD", "GET"]) await check(p, 503, m);
    for (const slug of [
      "sale-resale-consultation-checklist",
      "property-purchase-consultation-checklist",
      "revise-developer-payment-plan",
      "developer-payment-notice-checklist",
    ])
      await check("/guides/" + slug);
    await check(service);
    await check("/");
    console.log("Lifecycle, withdrawal, intake and outage checks passed");
  } catch (err) {
    console.error(err);
    throw err;
  } finally {
    const closing = browser?.close();
    for (const child of children) if (child.exitCode === null) child.kill();
    if (created) await db.query("DROP USER " + principal);
    await db.query("DROP DATABASE " + schema);
    await db.end();
    await closing;
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
