const assert = require("node:assert/strict");
const { test } = require("node:test");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");

test("public foundation keeps the verified route inventory and sitemap coverage", () => {
  const sitemap = readFileSync(resolve("apps/web/src/app/sitemap.ts"), "utf8");
  const catalog = readFileSync(resolve("apps/web/src/lib/content.ts"), "utf8");
  assert.match(sitemap, /\/consultation/);
  assert.match(sitemap, /\/services/);
  assert.match(sitemap, /\/guides/);
  assert.doesNotMatch(sitemap, /["']\/privacy["']/);
  assert.equal((catalog.match(/slug: "/g) || []).length, 14);
  assert.equal(catalog.match(/slug: "form-f-disputes"/g)?.length, 1);
  assert.equal(catalog.match(/slug: "delayed-handover"/g)?.length, 1);
  assert.equal(catalog.match(/slug: "non-registration"/g)?.length, 1);
  assert.equal(catalog.match(/slug: "development-consultations"/g)?.length, 1);
  assert.equal(catalog.match(/slug: "distress-deal-consultations"/g)?.length, 1);
});

test("shared intake has a native POST route and never uses personal query fields", () => {
  const form = readFileSync(resolve("apps/web/src/components/intake-form.tsx"), "utf8");
  const route = readFileSync(resolve("apps/web/src/app/consultation-submit/route.ts"), "utf8");
  assert.match(form, /method="post"/);
  assert.match(form, /action="\/consultation-submit"/);
  assert.match(form, /headers:\s*{\s*accept:\s*"application\/json"/);
  assert.doesNotMatch(route, /searchParams|URLSearchParams|fullName.*URL|email.*URL/i);
  assert.match(route, /NextResponse\.redirect/);
  assert.match(route, /reference=/);
});

test("missing detail middleware is no-store and returns recovery", () => {
  const middleware = readFileSync(resolve("apps/web/src/proxy.ts"), "utf8");
  const recovery = readFileSync(resolve("apps/web/src/app/missing-public/route.ts"), "utf8");
  assert.match(middleware, /no-store/);
  assert.match(recovery, /404/);
  assert.match(recovery, /\/services/);
  assert.match(recovery, /\/guides/);
});
