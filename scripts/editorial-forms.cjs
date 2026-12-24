const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { setTimeout: wait } = require("node:timers/promises");
const official =
  "https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/";
const external = "https://www.rics.org/";
const excerpt =
  "Build a record of your developer correspondence before a property consultation. Keep each project reference separate from your payment history, make a dated note of the reply and identify questions to take to a surveyor or to your developer at the next meeting.";
const body =
  `Keep a separate record for each project. Start with the [payment checklist](/guides/developer-payment-notice-checklist).

## Check the project

Look up the project in [Dubai Land Department Project Status Enquiry](${official}) and save the lookup date.

### Identify the source

For background on the surveying profession, visit the [Royal Institution of Chartered Surveyors](${external}) before comparing credentials.

- [ ] Keep the **original** email.
- [x] Record the delivery time.

| Record | Date |
| --- | --- |
| Statement | 24 December |

` +
  [
    "Reservation letter",
    "Purchase agreement",
    "Payment schedule",
    "Project correspondence",
    "Statement of account",
    "Developer notice",
    "Bank receipt",
    "Extension request",
    "Written response",
    "Updated payment plan",
    "Follow-up email",
    "Meeting notes",
  ]
    .map(
      (label, i) => `### ${label}

Keep the ${label.toLowerCase()} with the project reference. Note who supplied it and when, then cross-check any dates against the previous entry. Preserve the original file before adding annotations.

1. Give this record a distinct label, such as **entry ${i + 1}**.
2. Write down the amount or action mentioned and flag any discrepancy for discussion.
3. Record what still needs confirmation. Do not assume that a later message changes a payment deadline.`,
    )
    .join("\n\n");
module.exports = async function verifyForms({
  browser,
  token,
  base,
  check,
  preview,
  edit,
}) {
  const editor = await browser.newPage();
  editor.setDefaultTimeout(9000);
  await editor
    .context()
    .addCookies([{ name: "propexit_staff", value: token, url: base }]);
  const reader = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  editor.on("dialog", (dialog) => dialog.accept());
  const field = (name) => editor.getByLabel(name, { exact: false }).first();
  const button = (name) => editor.getByRole("button", { name, exact: true });
  const submit = async (name) =>
    Promise.all([editor.waitForEvent("load"), button(name).click()]);
  for (const kind of ["guides", "articles"]) {
    const guide = kind === "guides",
      noun = guide ? "Guide" : "Article";
    const slug = guide
      ? "prepare-correspondence"
      : "when-to-record-correspondence";
    const path = "/" + kind + "/" + slug;
    const title = guide
      ? "Prepare correspondence for a Dubai project"
      : "When should I record developer correspondence?";
    const root = base + "/admin/" + kind;
    await editor.goto(root);
    for(const section of ['guides','articles']){
      const target='a[href="/admin/'+section+'"]'
      assert.equal(await editor.locator('.dashboard-sidebar '+target).count(),1)
      assert.equal(await editor.locator('.dashboard-mobile-menu '+target).count(),1)
    }
    await editor
      .getByRole("link", { name: "Create " + noun, exact: true })
      .click();
    await editor.waitForLoadState("networkidle");
    await field("Headline").fill(title);
    await field("CMS excerpt").fill(excerpt);
    await field("SEO title").fill(title + " in Dubai");
    await field("Meta description").fill(excerpt.slice(0, 155));
    await field("Slug").fill(
      guide
        ? "developer-payment-notice-checklist"
        : "record-developer-payment-notice",
    );
    const picker=editor.locator('input[type=file]')
    await picker.setInputFiles({name:'invalid.jpg',mimeType:'image/jpeg',buffer:Buffer.from('invalid')})
    await editor.getByText(/Choose a valid, still/).waitFor()
    const event=editor.waitForEvent("filechooser")
    await picker.click()
    await (await event).setFiles("apps/web/public/propexit-brand.webp")
    await editor.locator(".social-preview").waitFor()
    await field("Image alternative").fill('PropExit social card')
    await field("Markdown body").fill(body);
    if (!guide) await field("Displayed publication date").fill("2019-04-03");
    await button("Save draft").click();
    await editor.locator("label [role=alert]").first().waitFor();
    assert.equal(await field("Markdown body").inputValue(), body);
    await field("Slug").fill(slug);
    await submit("Save draft");
    const id = new URL(editor.url()).pathname.split("/").at(-1);
    assert.ok(id.startsWith(guide ? "guide-" : "article-"), editor.url());
    await check(path, 404);
    const saved = await preview(id);
    const image=saved.copy.image.url
    assert.ok(image.startsWith('/editorial-images/'))
    assert.equal((await fetch(base+image)).status,404)
    assert.equal((await fetch(base+image+'?preview=1')).status,404)
    await editor.waitForFunction(()=>document.querySelector('.social-preview')?.naturalWidth===1200)
    assert.equal(saved.firstRelease, null);
    assert.equal(saved.copy.markdown, body);
    assert.equal(saved.history[0].operation, "create");
    assert.equal(
      (await edit("section/" + (guide ? "articles" : "guides") + "/" + id))
        .status,
      404,
    );
    assert.equal(
      (await edit("section/" + kind, { key: randomUUID(), copy: saved.copy }))
        .status,
      409,
    );
    await editor.goto(root);
    await editor.locator('a[href$="/' + id + '"]').click();
    await editor.waitForLoadState("networkidle");
    assert.equal(
      await editor.locator('details a[href="' + official + '"]').count(),
      1,
    );
    await field("Markdown body").fill(
      body + "\n\n[Unsafe](javascript:alert(1))",
    );
    await button("Save and preview").click();
    await editor.locator("label [role=alert]").first().waitFor();
    assert.equal((await preview(id)).copy.markdown, body);
    await field("Markdown body").fill(body + "\n\nKeep the record current.");
    await submit("Save and preview");
    await editor.waitForLoadState("networkidle");
    assert.equal(
      (await preview(id)).copy.markdown,
      body + "\n\nKeep the record current.",
    );
    await check(path, 404);
    await submit("Publish now");
    const html = await check(path);
    const media=await fetch(base+image)
    assert.equal(media.status,200)
    assert.equal(media.headers.get('content-type'),'image/jpeg')
    const meta=await require('sharp')(Buffer.from(await media.arrayBuffer())).metadata()
    assert.deepEqual([meta.width,meta.height],[1200,630])
    assert.ok(html.includes('property="og:image" content="https://propexit.ae'+image+'"'))
    assert.ok(html.includes('name="twitter:image" content="https://propexit.ae'+image+'"'))
    assert.ok(html.includes('property="og:image:alt" content="PropExit social card"'))
    assert.equal(html.match(/<h1[ >]/g)?.length, 1);
    assert.ok(
      html.includes(
        '<p>Look up the project in <a href="' +
          official +
          '">Dubai Land Department Project Status Enquiry</a> and save the lookup date.</p>',
      ),
    );
    assert.ok(
      html.includes(
        '<a href="' +
          external +
          '">Royal Institution of Chartered Surveyors</a> before comparing credentials.',
      ),
    );
    assert.ok(html.includes('<th scope="col">'));
    assert.ok((await check("/" + kind)).includes(path));
    assert.ok(!(await check(guide ? "/articles" : "/guides")).includes(path));
    assert.ok((await check("/sitemap.xml")).includes(path));
    await reader.goto(base + path);
    for (const link of [official, external])
      assert.equal(await reader.locator('p a[href="' + link + '"]').count(), 1);
    const live = await preview(id);
    assert.ok(live.firstRelease);
    if (!guide) {
      assert.match(html, /"datePublished":"2019-04-03"/);
      assert.match(html, /<time[^>]*>2019-04-03/);
      assert.ok(!live.firstRelease.startsWith("2019"));
    }
    await editor.waitForLoadState("networkidle");
    await picker.setInputFiles("apps/web/public/dubai-skyline.webp")
    await editor.waitForFunction(previous=>{const img=document.querySelector('.social-preview');return img&&img.naturalWidth===1200&&!img.src.endsWith(previous)},image)
    await field("Image alternative").fill("Replacement image")
    await submit("Save and preview")
    const replacement=(await preview(id)).copy.image.url
    assert.notEqual(replacement,image)
    assert.equal((await fetch(base+image)).status,200)
    assert.equal((await fetch(base+replacement)).status,404)
    await editor.waitForLoadState("networkidle")
    await submit("Publish now")
    assert.equal((await fetch(base+image)).status,404)
    assert.equal((await fetch(base+replacement)).status,200)
    await editor.waitForLoadState("networkidle")
    await button("Remove image").click()
    await submit("Save and preview")
    assert.equal((await preview(id)).copy.image,undefined)
    assert.equal((await fetch(base+replacement)).status,200)
    await editor.waitForLoadState("networkidle")
    await submit("Unpublish");
    assert.equal((await fetch(base+replacement)).status,404)
    assert.equal((await fetch(base+image)).status,404)
    console.log(noun,'sidebar, picker, private preview and social image release passed')
    await check(path, 404);
    assert.ok(!(await check("/sitemap.xml")).includes(path));
    console.log(
      noun,
      "form lifecycle passed",
      Buffer.byteLength(body),
      "Markdown bytes",
    );
  }
  const entry = {
    key: randomUUID(),
    copy: {
      ...(await preview()).copy,
      slug: "schedule-fixture",
      markdown: body,
      sections: [],
      sources: [],
      related: [],
      displayDate: undefined,
    },
  };
  const create = () => edit("section/articles", entry);
  const retries = await Promise.all([create(), create()]);
  assert.deepEqual(
    retries.map((r) => r.status),
    [201, 201],
  );
  const [a, b] = await Promise.all(retries.map((r) => r.json()));
  assert.equal(a.id, b.id);
  const start = new Date(Date.now() + 14400000 + 2200)
    .toISOString()
    .slice(0, -1);
  const release = await edit(a.id, {
    version: 0,
    action: "schedule",
    approved: true,
    start,
    copy: entry.copy,
  });
  assert.equal(release.status, 201);
  const path = "/articles/schedule-fixture";
  await check(path, 404);
  assert.equal((await preview(a.id)).firstRelease, null);
  await wait(2400);
  const live = await check(path);
  assert.ok(live.includes('"datePublished":"' + start.slice(0, 10) + '"'));
  assert.ok((await preview(a.id)).firstRelease);
  assert.equal(
    (await edit(a.id, { version: 1, action: "withdraw", approved: true }))
      .status,
    201,
  );
  await check(path, 404);
  console.log(
    "Idempotent creation and independent scheduled first release passed",
  );
};
