const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const {
  editorialCopy,
  changeSchema,
  publicPath,
} = require("@propexit/contracts");
const sql = readFileSync("db/migrations/005_editorial.sql", "utf8");
const guide = JSON.parse(sql.match(/\('grace','(\{.+\})'\)/)[1]);
const article = JSON.parse(sql.match(/\('notice','(\{.+\})'\)/)[1]);
test("cutover has a single owner and article stays a draft", () => {
  assert.equal(
    publicPath("grace", editorialCopy.parse(guide).slug),
    "/guides/request-developer-grace-period",
  );
  assert.equal(
    publicPath("notice", editorialCopy.parse(article).slug),
    "/articles/record-developer-payment-notice",
  );
  assert.ok(
    !readFileSync("apps/web/src/lib/content.ts", "utf8").includes(guide.slug),
  );
  assert.match(sql, /WHERE id='grace' AND version=0/);
});
test("only structured text and anchored HTTPS references are accepted", () => {
  const ref = guide.sources[0];
  for (const bad of [
    { title: "<script>bad()</script>" },
    { slug: "../staff" },
    { sections: [...guide.sections, guide.sections[0]] },
    { schema: {} },
    { displayDate: "2025-02-29" },
    ...[
      "javascript:alert(1)",
      "//example.com",
      "https://user@example.com",
      "http://example.com",
    ].map((url) => ({ sources: [{ ...ref, url }] })),
    { sources: [{ ...ref, anchor: "missing" }] },
  ]) {
    assert.equal(editorialCopy.safeParse({ ...guide, ...bad }).success, false);
  }
  assert.ok(
    changeSchema.safeParse({
      version: 2,
      action: "schedule",
      start: "2027-01-01T09:30",
      copy: {
        ...article,
        displayDate: "2020-02-29",
        sources: [{ ...ref, anchor: undefined }],
      },
    }).success,
  );
});

const { asMarkdown, renderBody } = require("@propexit/contracts/dist/markdown");
const { kindOf, reservedPath } = require("@propexit/contracts");
test("section namespaces preserve legacy and new paths", () => {
  assert.equal(kindOf("notice"), "articles");
  assert.equal(publicPath("guide-ab123", "sample"), "/guides/sample");
  assert.equal(publicPath("article-ab123", "sample"), "/articles/sample");
  assert.ok(reservedPath("/guides/developer-payment-notice-checklist"));
  assert.ok(reservedPath("/articles/create"));
});
test("legacy source placement and section IDs survive conversion", () => {
  const { links, html } = renderBody(asMarkdown(guide));
  assert.deepEqual(links, [guide.sources[0].url]);
  assert.match(html, /id="checklist"/);
  assert.ok(html.indexOf('id="project-status"') < html.indexOf(links[0]));
  assert.equal(html.match(/<a href=/g).length, 1);
});
test("Markdown escapes HTML and preserves internal anchors and inline HTTPS links", () => {
  const { html, links } = renderBody(
    "See [the table](#records) and [the guide](/guides#example).\n\n## Records\n\n### Research\n\nRead [the source](https://example.org/resource?a=1&b=2) first.\n\n<script>alert(1)</script>",
  );
  assert.deepEqual(links, [
    "#records",
    "/guides#example",
    "https://example.org/resource?a=1&b=2",
  ]);
  assert.match(html, /id="records"/);
  assert.match(html, /a=1&amp;b=2/);
  assert.doesNotMatch(html, /<script>/);
  for (const input of [
    "# Duplicate",
    "Title\n===",
    "[link](javascript:alert(1))",
    "[link](//example.org)",
    "[link](http://example.org)",
    "[link](data:text/html,abc)",
    "[link](/staff)",
    "[link](#unknown)",
  ])
    assert.throws(() => renderBody(input), input);
});

test("social image uploads are decoded, bounded and stripped of metadata",async()=>{
 const {socialJpeg}=require("../dist/social-image")
 const sharp=require("sharp")
 const {Readable}=require("node:stream")
 const {socialImageLimit}=require("@propexit/contracts")
 const render=bytes=>socialJpeg(Readable.from([bytes]))
 for(const format of ["png","jpeg","webp"]){
 const input=await sharp({create:{width:640,height:420,channels:3,background:"white"}}).withMetadata().toFormat(format).toBuffer()
 const result=await sharp(await render(input)).metadata()
 assert.deepEqual([result.format,result.width,result.height,result.exif],["jpeg",1200,630,undefined])
 }
 await assert.rejects(render(Buffer.from("<svg></svg>")),/valid, still/)
 await assert.rejects(render(Buffer.alloc(socialImageLimit+1)),/5 MB/)
})
test("social cards preserve existing URLs and allow only managed local paths",()=>{
 const copy=url=>editorialCopy.safeParse({...article,image:{url,alt:"Card"}}).success
 assert.ok(copy("https://example.org/card.jpg"))
 assert.ok(copy("/editorial-images/"+"a".repeat(32)+".jpg"))
 for(const bad of ["/staff/secret","javascript:test","/editorial-images/../private.jpg"])assert.ok(!copy(bad))
})
