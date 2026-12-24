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
