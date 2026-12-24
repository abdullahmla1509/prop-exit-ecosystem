const assert = require("node:assert/strict");

module.exports = async function verifyRoles({
  db,
  token,
  password,
  api,
  base,
  browser,
}) {
  const tokens = [null, token];
  const email = (i) =>
    i === 1 ? "fixture@example.com" : "staff" + i + "@example.com";
  async function call(
    i,
    path,
    data,
    method = data ? "POST" : "GET",
    expected = [200, 201],
  ) {
    const r = await fetch(api + path, {
      method,
      headers: {
        ...(tokens[i] ? { authorization: "Bearer " + tokens[i] } : {}),
        "content-type": "application/json",
      },
      body: data ? JSON.stringify(data) : undefined,
    });
    if (!expected.includes(r.status))
      throw Error(
        i +
          " " +
          method +
          " " +
          path +
          " " +
          r.status +
          " " +
          (await r.text()).slice(0, 150),
      );
    return r;
  }
  const json = async (...args) => (await call(...args)).json();
  const web = (i, path, options = {}) =>
    fetch(base + path, {
      redirect: "manual",
      headers: { cookie: "propexit_staff=" + tokens[i] },
      ...options,
    });
  async function moved(i, path, target) {
    const r = await web(i, path);
    assert.equal(r.status, 307, path);
    assert.equal(new URL(r.headers.get("location"), base).href, base + target);
    assert.match(r.headers.get("cache-control"), /no-store/);
    assert.match(r.headers.get("x-robots-tag"), /noindex/);
  }
  for (const i of [2, 3])
    tokens[i] = (
      await json(0, "/staff/session", { email: email(i), password })
    ).token;
  const [[media]] = await db.query("SELECT name FROM editorial_images LIMIT 1");
  const [grants] = await db.query("SELECT account_id FROM editorial_editors");
  assert.deepEqual(
    grants.map((g) => g.account_id),
    [2],
  );
  assert.equal((await json(1, "/staff/me")).role, "admin");
  for (const i of [2, 3]) {
    for (const url of [
      "/admin",
      "/admin/articles",
      "/admin/guides/create",
      "/admin/articles/notice",
      "/staff/editorial/grace",
      "/staff/editorial/articles/notice",
    ])
      await moved(i, url, "/staff");
    for (const url of [
      "/admin/summary",
      "/admin/users",
      "/admin/audit",
      "/editorial/access/check",
      "/editorial/notice",
      "/editorial/section/articles",
      "/editorial/section/guides/grace",
    ])
      await call(i, url, null, "GET", [403]);
    for (const url of [
      "/editorial/images/upload",
      "/editorial/section/guides",
      "/editorial/section/articles",
      "/editorial/grace",
    ])
      await call(i, url, {}, "POST", [403]);
    for (const action of ["save", "withdraw", "schedule", "publish"])
      await call(
        i,
        "/editorial/section/articles/notice",
        { action },
        "POST",
        [403],
      );
    assert.equal(
      (await web(i, "/admin/editorial/images", { method: "POST" })).status,
      403,
    );
    assert.equal(
      (await web(i, "/staff/editorial/articles", { method: "POST" })).status,
      403,
    );
    assert.equal(
      (await web(i, "/api/editorial/images", { method: "POST" })).status,
      404,
    );
    if (media) {
      await call(
        i,
        "/editorial/preview-images/" + media.name,
        null,
        "GET",
        [403],
      );
      assert.equal(
        (await web(i, "/admin/editorial-images/" + media.name)).status,
        403,
      );
      assert.equal(
        (await web(i, "/editorial-images/" + media.name + "?preview=1")).status,
        404,
      );
    }
  }
  await moved(1, "/staff/editorial/notice", "/admin/articles/notice");
  await moved(1, "/staff/editorial/guides/grace", "/admin/guides/grace");
  await moved(1, "/staff/editorial/articles/create", "/admin/articles/create");
  await moved(
    1,
    "/staff/editorial/guides?page=2&q=test&next=https://example.org",
    "/admin/guides?page=2&q=test",
  );
  const refs = (await json(1, "/admin/cases")).cases.map((c) => c.reference);
  assert.equal(refs.length, 2);
  const ids = [];
  const assign = async (ref, owner) => {
    const item = await json(1, "/admin/cases/" + ref);
    return json(
      1,
      "/admin/cases/" + ref,
      {
        version: item.version,
        assigneeAccountId: owner,
        status: "received",
        priority: "routine",
        nextAction: "Check fixture",
      },
      "PATCH",
    );
  };
  for (const [index, ref] of refs.entries()) {
    const { version } = await assign(ref, index + 2);
    const converted = await json(
      1,
      "/admin/consultations/" + ref + "/convert",
      {
        version,
        confirmIdentity: true,
        createClient: true,
        fullName: "Customer " + index,
      },
    );
    ids.push(converted.caseId);
  }
  const root = "/cases/" + ids[0];
  const doc = await json(2, root + "/documents", {
    category: "evidence",
    filename: "fixture.pdf",
    mimeType: "application/pdf",
    contentBase64: Buffer.from("%PDF-1.4\nfixture").toString("base64"),
  });
  await json(2, root + "/notes", { body: "Private assignment note" });
  await json(2, root + "/follow-ups", {
    title: "Follow up",
    priority: "routine",
    ownerAccountId: 2,
    dueDate: "2027-06-12",
  });
  await json(2, root + "/proposals", {
    type: "grace-period",
    title: "Private proposal",
  });
  const download = root + "/documents/" + doc.id;
  const children = [
    "",
    "/activity",
    "/notes",
    "/follow-ups",
    "/proposals",
    "/documents",
    "/documents/" + doc.id,
  ];
  const denied = async (i) => {
    for (const suffix of children)
      await call(i, root + suffix, null, "GET", [403, 404]);
    await call(i, root + "/notes", { body: "Not allowed" }, "POST", [403, 404]);
    await call(
      i,
      root,
      { status: "open", nextAction: "Denied", version: 1 },
      "PATCH",
      [403, 404],
    );
    await call(i, "/staff/cases/" + refs[0], null, "GET", [403, 404]);
    await call(
      i,
      "/staff/cases/" + refs[0] + "/conversion",
      null,
      "GET",
      [403, 404],
    );
    await call(
      i,
      "/staff/cases/" + refs[0],
      {
        status: "received",
        priority: "routine",
        nextAction: "Denied",
        version: 1,
      },
      "PATCH",
      [403, 404],
    );
    assert.equal((await web(i, "/api" + download)).status, 403);
  };
  await denied(3);
  assert.equal((await web(2, "/api" + download)).status, 200);
  for (const i of [2, 3]) {
    assert.equal((await json(i, "/staff/summary")).total, 1);
    assert.deepEqual(
      (await json(i, "/staff/cases?status=received")).cases.map(
        (c) => c.reference,
      ),
      [refs[i - 2]],
    );
    assert.equal((await json(i, "/staff/cases?q=" + refs[3 - i])).total, 0);
    assert.equal(
      (await json(i, "/staff/cases?assigneeAccountId=" + (5 - i))).total,
      0,
    );
    assert.deepEqual(
      (await json(i, "/cases")).map((c) => c.id),
      [ids[i - 2]],
    );
  }
  assert.equal((await json(1, "/cases")).length, 2);
  await moved(1, "/staff/cases/" + refs[0], "/admin/consultations/" + refs[0]);
  await moved(1, "/staff/cases-detail/" + ids[0], "/admin/cases/" + ids[0]);
  console.log("Direct role and assignment matrix passed");
  const pages = [];
  if (browser)
    for (const i of [1, 2, 3]) {
      const page = (pages[i] = await browser.newPage({
        viewport: { width: 1440, height: 960 },
      }));
      page.setDefaultTimeout(9000);
      await page.goto(base + "/staff/sign-in");
      await page.getByLabel("Email address").fill(email(i));
      await page.getByLabel("Password").fill(password);
      await page.getByRole("button", { name: "Sign in", exact: true }).click();
      const home = i === 1 ? "/admin" : "/staff";
      await page.waitForURL(base + home);
      const labels =
        i === 1
          ? [
              "Dashboard",
              "Consultations",
              "Workspace",
              "Guides",
              "Articles",
              "Users",
              "Audit",
            ]
          : ["Consultations", "Workspace", "Dashboard"];
      const links = page.locator(".dashboard-sidebar nav a");
      await links.first().waitFor();
      assert.deepEqual(await links.allTextContents(), labels);
      if (i !== 1)
        assert.equal(
          await page.locator(".summary-card strong").first().textContent(),
          "1",
        );
      const paths = await links.evaluateAll((nodes) =>
        nodes.map((n) => n.getAttribute("href")),
      );
      for (const path of paths) {
        const response = await page.goto(base + path);
        assert.equal(response.status(), 200, path);
        await page.locator("main h1").first().waitFor();
        const body = await page.locator("main").innerText();
        if (path.endsWith("/consultations"))
          for (const [j, ref] of refs.entries())
            assert.equal(body.includes(ref), i === 1 || i === j + 2);
        if (path.endsWith("/cases-list") || path === "/admin/cases")
          for (const j of [0, 1])
            assert.equal(
              body.includes("Customer " + j),
              i === 1 || i === j + 2,
            );
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(base + home);
      await page.locator(".dashboard-mobile-menu summary").click();
      const mobile = page.locator(".dashboard-mobile-menu nav a");
      assert.deepEqual(await mobile.allTextContents(), labels);
      await mobile.getByText("Workspace", { exact: true }).click();
      await page.waitForURL(
        base + (i === 1 ? "/admin/cases" : "/staff/cases-list"),
      );
      if (i !== 1) {
        await page.locator("main a", { hasText: "Open" }).first().click();
        await page
          .getByRole("heading", { name: "Customer " + (i - 2), exact: true })
          .waitFor();
      }
    }
  await assign(refs[0], 3);
  await denied(2);
  assert.equal((await json(2, "/staff/summary")).total, 0);
  assert.equal((await json(3, "/staff/summary")).total, 2);
  assert.equal((await web(3, "/api" + download)).status, 200);
  assert.equal((await web(1, "/api" + download)).status, 200);
  assert.equal(
    (await json(3, root + "/notes"))[0].body,
    "Private assignment note",
  );
  if (browser) {
    await pages[2].reload();
    await pages[2].waitForURL(base + "/staff");
    assert.equal(
      await pages[2].locator(".summary-card strong").first().textContent(),
      "0",
    );
    await pages[3].goto(base + "/staff/cases-detail/" + ids[0]);
    await pages[3]
      .getByText("Private assignment note", { exact: false })
      .first()
      .waitFor();
  }
  // Old JWT must follow the current database role and active flag.
  await db.query("UPDATE accounts SET role='admin' WHERE id=3");
  await call(3, "/editorial/notice");
  await db.query("UPDATE accounts SET role='staff' WHERE id=3");
  await call(3, "/editorial/notice", null, "GET", [403]);
  await db.query("UPDATE accounts SET active=0 WHERE id=3");
  await call(3, "/staff/me", null, "GET", [401]);
  await moved(3, "/staff", "/staff/sign-in");
  console.log("Role menus, sign-in, live role changes and reassignment passed");
};
