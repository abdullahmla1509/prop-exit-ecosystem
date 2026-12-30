# Publishing tracker

## Public expansion checklist · 2026-12-25

Local Compose inventory at ce96502 plus this batch. Refresh the published sitemap before each CMS batch.

- [x] /services — compare ten services and prepare. PropExit owns the static Next page in apps/web/src/app/(public)/services/page.tsx and hub.module.css. Service names, descriptions and process come from lib/content.ts. Incoming links include shared navigation and footer, consultation and service details. Rebuild web for changes. No CMS or database changes.
- [x] /services/sale-resale-consultation — private resale preparation, including completed-property consultation only. Incoming links from / and /services.
- [x] /services/off-plan-consultations — buyer preparation before reservation or signing. Incoming links from / and /services.
- [x] /services/distress-deal-consultations — Dubai off-plan payment pressure and resale options. Incoming links from /, /services and public navigation. See SERVICE_CATALOGUE.md for local checks.
- [x] /services/development-consultations — project stage and records review for Dubai landowners and stakeholders. Incoming links from /, /services and public navigation. See SERVICE_CATALOGUE.md for local checks.
- [x] /services/non-registration — initial sale evidence for Dubai off-plan buyers. Incoming from /, /services, Off-Plan Consultations, Development Consultations and public navigation.
- [x] /services/delayed-handover — Dubai off-plan handover dates, notices and evidence. Incoming from /, /services, Off-Plan Consultations, Development Consultations and public navigation.
- [x] /services/developer-grace-period — prepare and track a request for one delayed instalment. Incoming links include /, /services and /services/sale-resale-consultation.
- [x] /services/payment-plan-restructuring — compare revised instalments and prepare a developer proposal. Incoming links include /, /services and /services/developer-grace-period.
- [x] /services/form-f-disputes — Dubai buyer and seller consultation on stalled sales, conditions and deposits. Incoming from /, /services and public navigation.
- [x] /services/settlement-negotiation — compare proposals, counteroffers and confirmed terms. Incoming links include /, /services and /services/payment-plan-restructuring. The local sitemap confirms the hub and all ten service details are complete.
- [x] /about — PropExit purpose, audiences and consultation approach. Incoming links from public navigation and footer.
- [x] /how-it-works — consultation process, preparation and proposal approval. Incoming links from shared navigation, home, About and Services.
- [x] /faq — consultation, property, developer payments, approval and privacy questions with official checks. Incoming links from the homepage, footer, Services hub and How It Works.
- [x] /consultation and /#contact — local standalone verification. Docker refresh and MariaDB integration check pending.
- [ ] Next /guides, then /guides/sale-resale-consultation-checklist, /guides/property-purchase-consultation-checklist, /guides/revise-developer-payment-plan, /guides/developer-payment-notice-checklist and /guides/request-developer-grace-period
- [ ] /articles (no published detail in the local sitemap)
- [ ] /privacy (outside sitemap), utility review of /robots.txt, /sitemap.xml and missing-page behavior
- [ ] / final review

Local verification on the rebuilt Docker web service at 127.0.0.1:3100 passed. GET and HEAD 200, prerendered HTML with one H1, index/follow, canonical and sitemap https://propexit.ae/services, OG, X card and Organization JSON-LD. Edge at 1440px and script-free 390px and 320px showed no page overflow. Checked keyboard disclosures, scrollable table with row and column headers, main links, all five service topic selections and both DLD destinations. Decoded HTML grew from 39,286 to 64,882 bytes. Desktop decoded external JS remained 485,350 bytes. Root npm test (14), typecheck and build passed. Production, field metrics and external crawling remain unverified.

## Consultation verification · 2026-12-25

Baseline ca7f95a. PropExit-owned apps/web/src/app/(public)/consultation/page.tsx and consultation.module.css. Dynamic server rendering, existing shared form, POST handler and assignment logic unchanged. Incoming links from public navigation, all five services, About, FAQ and How It Works. Verified DLD project status, title deed validity and application status. No fixed fees or response times assumed.

Standalone Next production build, GET and HEAD 200, canonical https://propexit.ae/consultation, index/follow, sitemap and social metadata checked. One H1, form and guidance in initial HTML. Decoded HTML 21,427 to 32,486 bytes. Edge at 1440, 768, 390 and 320px with reduced motion and mobile scripts disabled. Checked focus, preparation anchor, table navigation, links and five topic selections. Homepage main HTML matched after normalising request IDs. Root tests (14), typecheck and build passed.

Isolated browser fixtures used the real Next handler and Cases.create via a test HTTP adapter with in-memory SQLite. Five submissions across both surfaces produced five cases and events after duplicate replays. Checked privacy acknowledgement, validation recovery, network retry, receipt, payment warning, no-script 303 and redirect privacy. Automatic review blocked disposable Docker testing due to workspace credits. Verify MariaDB and assignment integration and rebuild web when available. Separate preview at 127.0.0.1:39100 uses the local API. Production and field checks open.

## FAQ verification · 2026-12-25

Baseline 2994213 with local How It Works changes. Static PropExit copy in apps/web/src/app/(public)/faq/page.tsx and faq.module.css. Rebuild web for changes. Verified DLD project status, title deed validity, application status and Dubai Law 19 of 2020 amending Article 11. No specific pricing, response time or notice period assumed.

Local Docker GET and HEAD 200, canonical https://propexit.ae/faq, index/follow, sitemap, social metadata, Organization and FAQPage verified. All 18 schema question and answer pairs matched native disclosures. One H1. Decoded HTML 22,846 to 77,175 bytes. Desktop decoded external JS 485,213 bytes. Edge at 1440, 768, 390 and 320px with reduced motion and mobile scripts disabled. Tested five topic jumps, keyboard disclosures, table headers and scrolling, internal links and fragments, both consultation links and back navigation. Homepage, About, How It Works and Services main HTML matched after normalising generated request IDs. Root tests (14), typecheck, production and Docker builds passed. No submissions. Production, field performance and crawling unverified.

## How It Works verification · 2026-12-25

Restored the existing decorative scroll progress bar between the process heading and four cards at /how-it-works#process. Incoming links unchanged. Root tests, typecheck, production and Docker builds passed. Verified scroll response, static reduced-motion state and spacing in Edge at 1440, 390 and 320px.

Baseline 2994213. PropExit owns the static page in apps/web/src/app/(public)/how-it-works/page.tsx and process.module.css. Uses existing hub styles. Rebuild web for copy changes. Checked DLD Project Status Enquiry and Application Status Enquiry. No fixed fee, response time or follow-up channel assumed.

Local Docker GET and HEAD 200, canonical https://propexit.ae/how-it-works, index/follow, sitemap, social metadata and Organization verified. Prerendered HTML with one H1, four ordered steps and official links. Decoded HTML 24,469 to 44,942 bytes. Desktop decoded external JS 485,213 bytes. Edge widths 1440, 768, 390 and 320px with reduced motion, mobile scripts disabled. Verified keyboard focus, table headers and scrolling, preparation anchor, disclosures, main links, both CTAs and back navigation. Home, About and Services main HTML matched after normalising the generated request ID. Disposable MariaDB, Nest and Next fixtures confirmed receipt with and without JS, payment warning and stable reference on repeat submission. Temporary container stopped. Root tests (14), typecheck, build and Docker web rebuild passed. Production, field performance and crawling unverified.

## About verification · 2026-12-25

Baseline 69aec06. PropExit-owned static content in apps/web/src/app/(public)/about/page.tsx and about.module.css. Rebuild web for changes. Existing Dubai interior asset, organization identity and consultation route retained. Checked DLD Project Status Enquiry and initial sale registration. No unverified history, licensing or partnership claims. The final privacy notice and support contact still need approval before live intake.

Local Compose GET and HEAD 200, canonical https://propexit.ae/about, index/follow and sitemap confirmed. Prerendered HTML contained one H1, three ordered steps, source links, social metadata and AboutPage linked to Organization. Decoded HTML 20,691 to 42,165 bytes. Desktop decoded external JS 485,213 bytes. Edge at 1440, 768, 390 and 320px with reduced motion, mobile scripts disabled. Checked responsive image, keyboard focus, both consultation links through intake and back, and all internal main links. Hub and five detail main HTML comparisons matched. Homepage matched after normalising the generated intake request ID. Root tests (14), typecheck, build and Docker web rebuild passed. No enquiry submitted. Production, crawling and field metrics unverified.

## Settlement verification · 2026-12-25

Baseline 1fc55b6. PropExit service record in lib/content.ts. Server-rendered by apps/web/src/app/(public)/services/[slug]/page.tsx and settlement.tsx. Existing published CMS relationships preserved. Rebuild web for copy changes. No migration. Verified the DLD enquiry channel and Dubai Law 19 of 2020 Article 11 amendment. The signed addendum explanation is limited to the DLD-mediated procedure. Actual obligations, deadlines and releases need individual review.

Local Compose GET and HEAD 200, canonical https://propexit.ae/services/settlement-negotiation, index/follow, sitemap, social metadata, Organization, BreadcrumbList and Service verified. Initial HTML included one H1, guidance and source links. Decoded HTML grew from 23,169 to 58,928 bytes. Desktop decoded external JS measured 485,350 bytes. Edge at 1440, 768, 390 and 320px with reduced motion and mobile scripts disabled. Verified keyboard table scrolling, row and column headers, ordered steps, five disclosures, checklist anchor, notice guide, related services, both settlement CTAs, payment and notice fields and back navigation. Hub and sibling main HTML matched baseline. Root tests (14), typecheck, production build and Docker web rebuild passed. No enquiry submitted. Production, field performance and crawling unverified.

## Payment plan verification · 2026-12-25

Baseline 7a24d7f. PropExit service record in lib/content.ts. Server-rendered purchase payment support in apps/web/src/app/(public)/services/[slug]/page.tsx, payment-plan.tsx and payment-plan.module.css. Existing optional CMS links preserved. Rebuild web for copy changes. No migration. Checked DLD project status, contractual dispute enquiries and Dubai Law 19 of 2020 amending Article 11. Charges, deadlines, conditions and effective dates require individual confirmation.

Local Docker GET and HEAD 200, canonical https://propexit.ae/services/payment-plan-restructuring, index/follow, sitemap, social metadata, Organization, BreadcrumbList and Service verified. One H1, caption, source links and steps in initial HTML. Decoded HTML 23,577 to 56,841 bytes. Desktop decoded external JS 485,350 bytes. Edge 1440, 768, 390 and 320px with reduced motion and mobile scripts disabled. Verified all example rows and both AED 100,000 totals, keyboard table scrolling, disclosures, checklist anchor, guide, related services, both payment-plan CTAs, payment and notice fields and back navigation. Hub and four sibling main HTML comparisons matched. Root tests (14), typecheck, build and Docker web rebuild passed. No enquiry submitted. Production, field performance and crawling unverified.

## Developer grace period verification · 2026-12-25

Baseline 844a5a2. PropExit service record in lib/content.ts. The existing dedicated route delegates to apps/web/src/app/(public)/services/[slug]/page.tsx, which selects grace.tsx for this service. Server rendering keeps the published guide relationship dynamic. Rebuild web for copy changes. No migration. Checked DLD project status, contractual dispute enquiry and Dubai Law 19 of 2020 amending Article 11. Individual terms, notice status and deadlines require case-specific confirmation.

Local Compose GET and HEAD 200, canonical https://propexit.ae/services/developer-grace-period, index/follow, sitemap, OG, X, Organization, BreadcrumbList and Service verified. Initial HTML contained one H1, three date labels, four steps and official links. Decoded HTML 23,313 to 55,169 bytes. Desktop external JS 485,350 decoded bytes. Edge at 1440, 768, 390 and 320px with reduced motion and mobile scripts disabled. Verified keyboard table scrolling, disclosures, checklist anchor, both guides, service links, both CTAs through selected grace-period topic, payment and notice fields and back navigation. Hub and sibling main HTML matched baseline. Root tests (14), typecheck, Docker build and root build passed. Repeated build and browser checks separately after memory pressure. No enquiry submitted. Production, field metrics and crawling unverified.

## Purchase consultation verification · 2026-12-25

Baseline 53ff82c plus local resale changes. PropExit service record in lib/content.ts. The purchase branch in apps/web/src/app/(public)/services/[slug]/page.tsx renders purchase.tsx with existing public CMS relationships, hub styles and shared schema. Rebuild web for copy changes. No migration. Checked DLD Project Status Enquiry, initial sale registration and Verify Title Deed. Buyers should confirm refund, booking and milestone terms in writing for their offer.

Local Docker web rebuild passed. GET and HEAD 200, canonical https://propexit.ae/services/purchase-consultation, index/follow, sitemap, social tags, Organization, BreadcrumbList and Service verified. Initial HTML contained one H1, guidance and source links. Decoded HTML grew from 23,077 to 53,611 bytes. Desktop decoded external JS measured 485,350 bytes. Edge at 1440, 768, 390 and 320px with reduced motion, mobile without scripts. Verified checklist anchor, table headers and keyboard scrolling, four disclosures, published purchase guide, both purchase CTAs through selected topic and stage fields, and back navigation. Hub and all four sibling main HTML comparisons matched. Root npm test (14), typecheck and build passed. No enquiry submitted. Production, field metrics and external crawling remain unverified.

## Sale and resale verification · 2026-12-25

Baseline 53ff82c, local Compose web rebuild. PropExit owns the service record in lib/content.ts. apps/web/src/app/(public)/services/[slug]/page.tsx selects resale.tsx for this service only. Server-rendered with existing optional published relationships and shared hub styles. Rebuild web for copy changes. No migration or publication changes. Confirm specific developer approvals, fees and payment conditions in writing for each unit. Reviewed Dubai Law 13 of 2008 Article 3, amendments 9 of 2009, 19 of 2017 and 19 of 2020, DLD Project Status Enquiry and Property Sale Registration.

GET and HEAD 200, canonical https://propexit.ae/services/sale-resale-consultation, index/follow and sitemap present. One H1, social tags, Organization, BreadcrumbList and Service schema verified. HTML 23,087 to 53,141 decoded bytes. Edge desktop decoded external JS 485,350 bytes. At 1440, 768, 390 and 320px checked layout, checklist anchor, table headers, keyboard focus, disclosures, both CTAs through topic and stage fields and back navigation. Mobile ran without scripts. All internal body destinations returned 200. Hub and four sibling main HTML comparisons matched. npm test (14), npm run typecheck and npm run build passed. No enquiry submitted. Production, field performance and crawling remain unverified.

## Current access policy and menu map

All active admins may operate all modules. Publishing is admin-only. Legacy editorial_editors rows are retained as history and confer no privileges. Do not grant legacy access or promote a staff account solely to publish unless full administration rights are intended. Authentication uses /staff/sign-in with role-specific landing pages. Sign out clears the shared session cookie.

| Module | Admin | Staff |
| --- | --- | --- |
| Dashboard | /admin | /staff |
| Consultations | /admin/consultations | /staff/consultations |
| Consultation detail | /admin/consultations/{reference} | /staff/cases/{reference} |
| Workspace | /admin/cases | /staff/cases-list |
| Workspace detail | /admin/cases/{id} | /staff/cases-detail/{id} |
| Guides | /admin/guides | Denied |
| Articles | /admin/articles | Denied |
| Users | /admin/users | Denied |
| Audit | /admin/audit | Denied |

- Staff menus contain Consultations, Workspace and Dashboard in that order. Counts, queue filters, search, conversion matches and workspace records use server-derived scope. Case reads hold the assignment lock across dependent queries including documents. Changes become effective on subsequent requests, including old links and still-valid session tokens. Downloaded files and information already displayed cannot be recalled.
- /staff/editorial/{guides,articles} and their /create and /{record} pages redirect authenticated admins to their /admin equivalents. Pilot aliases /staff/editorial/grace and /staff/editorial/notice resolve to /admin/guides/grace and /admin/articles/notice. Admin visits to the old staff queue, consultation and workspace routes return to matching admin pages. Safe pagination, search and filter parameters are retained. Staff are sent to /staff for admin-only pages. Anonymous page requests go to sign-in. Legacy writes are denied. The old upload endpoint has been retired.
- New uploads use /admin/editorial/images. Private previews use /admin/editorial-images/{name}. Legacy ?preview=1 requests also require a current admin. Published /editorial-images/{name}, /guides, /articles, public details and sitemap retain their original visibility rules and URLs.
- No new migration. Use the existing migrations through 007_editorial_images.sql and the current table grants. Back up the database and private storage. Verify schema_migrations, editorial_images, existing staff assignments and the notice article state before rollout. Build matching API and web images. Deploy the API first to close legacy staff access, then switch the web image. Never reset volumes. Revert only to a compatible admin-only pair or restrict editorial traffic during recovery. A pre-change API would restore legacy grant access.

## Admin migration verification, 2026-12-24

Baseline 04141b9. Windows, isolated MariaDB 11.4.5 with migrations 001 through 007, Nest, standalone Next production build and Edge via Playwright. npm test (14 tests), npm run typecheck, npm run build and node scripts/verify-editorial.cjs passed. The fixture runner used PILOT_TEST_PORT=33941 and PILOT_PLAYWRIGHT pointing to the temporary Playwright installation.

- Desktop and mobile sign-in and navigation covered an admin without a grant and two staff accounts, one with a legacy grant. Direct requests covered protected pages, redirects, private cache headers, writes, previews, scoped search and counts, child records, role changes, disabled accounts and document access after reassignment in open sessions.
- Both editors passed create, edit, Markdown, image selection, alt text, replacement, private removal and publishing checks. Public image visibility, withdrawal, scheduled release, metadata, sitemap, no-script navigation, both intake surfaces and outage handling passed. Local article response headers took 20–74 ms with 25,291–25,772 decoded bytes. These are fixture observations only.
- Changed API files under apps/api/src include controllers.ts, main.ts, editorial.ts, cases.ts and workspace.ts, plus packages/contracts/src/index.ts. Web changes cover next.config.ts, proxy.ts, lib/staff-session.ts, lib/protected-request.ts, components/dashboard-layout.tsx, globals.css, admin and staff route trees, image handlers and the document handler. Verification lives in scripts/verify-roles.cjs, scripts/verify-editorial.cjs and scripts/editorial-forms.cjs. See EDITORIAL_HANDOFF.md for editor guidance.
- Temporary schema and users removed. Docker was unavailable. Existing deployment data, proxy behavior, live notice and image state, and external checks remain unverified.

Earlier milestone results below describe the original verification environments.

## Milestone 2 pilot
Baseline c9cb638, clean Windows checkout. Root instructions and foundation tests available. External audit, handoff, brief and plan absent from checkout. Next 16.5.3 App Router, Nest 11.2.14, mysql2 UTC strings, Compose MariaDB 11.4, numbered SQL via db/migrate.sh. No existing CMS, analytics tag or separate CDN config found.
Production metadata defaults to https://propexit.ae pending confirmation. Lowercase, no terminal slash except root. Tracking excluded from canonical. Public team owns static /about /how-it-works /faq /services and five service details from content.ts, /guides and five checklist details, dynamic / and /consultation with shared intake. All expected indexable 200. /privacy excluded, /admin /staff and intake writes private or non-discovery. Preserve /#contact. Baseline sitemap from static inventory. No measured performance baseline.
Pilot transfers only /guides/request-developer-grace-period to editors. Incoming from /guides, selected home resources and /services/developer-grace-period. /articles links to /articles/record-developer-payment-notice only upon release, with reciprocal contextual links to service and guide and optional home selection. Every release, edit to live content, rename, schedule boundary, expiry or withdrawal changes the request-time projection for details, directories, reverse links, resources and sitemap. No shared snapshots. Draft saves affect preview only.
## Cutover and operation

1. Back up the existing database and retain the previous images. Check the canonical origin and proxy in the intended environment. Keep HTML, API, errors, redirects and sitemap out of shared caches. The internal API must be trusted and private. Keep UTC clocks synchronized.
2. Build matching images with `docker compose build api web`. Start db, run `docker compose run --rm migrate`, then start the API. Check migration 005 in schema_migrations. Query `/v1/editorial/public?path=/guides/request-developer-grace-period` on the internal API. Compare the title, intro and three points against c9cb638. Confirm the notice draft is absent and the Dubai Land Department link is in project-status. Switch web traffic only after this check. Check the four static guides, both intake forms, sitemap and access controls again. No volume resets.
3. Sign in as an active administrator and visit `/admin/guides/grace` or `/admin/articles/notice`. PropExit is the sole organizational byline. Verify copy, social media rights, labels, HTTPS destinations and placement before confirming. The new article text is a proposal awaiting approval.
4. Save privately or publish the form directly. Dubai wall time uses UTC+04. Start is inclusive and end exclusive. Blank expiry clears expiry on the new release. Only one pending release is retained. A replacement cancels pending releases. Saving a draft leaves any schedule intact. Unpublish ends visibility and cancels pending releases. First release is the earliest effective noncancelled revision start, independent of displayed date. For the migrated guide this measures editorial cutover only. Source order is array order. Cross-links work in both directions while either endpoint requests them. To remove a link clear it at its originating record. Version conflicts return 409. Reload before retrying.
5. Roll back to a compatible editorial-aware build with the same schema. Before the first editorial change the old web image is safe only if its static guide matches the approved live version and path. After any withdrawal or rename keep editorial routing in place or serve maintenance responses until fixed. Never restore withdrawn copy via a static fallback. Preserve migrations and path history.

## Evidence and file map

Windows, Node 24.21, isolated MariaDB 11.4.5 and production Next standalone on loopback, working tree based on c9cb638. `npm test` passed 9 tests. `npm run typecheck`, `npm run build` and `git diff --check` passed. Four checklist routes prerendered. Dynamic pilot details, service, directories, resources and sitemap use request-time visibility. /articles is linked from home even while empty. Pagination uses 10 per page, self canonical from page 2. Page 1 redirects to the directory. Missing pages return 404.

After build use `node scripts/verify-editorial.cjs` with PILOT_TEST_PORT set to a disposable loopback MariaDB port (tested 33941), PILOT_TEST_PASSWORD if needed, and PILOT_PLAYWRIGHT pointing to an installed Playwright package for Edge. Requires schema and user creation privileges and free ports 39100/39101. Creates random fixtures. Tested migrations 001-004 with account data then 005, grants from migrate.sh, repeat application and withdrawal replay. Anonymous and ungranted previews refused. Tested separate assignment and editorial checks, duplicate release race, backdated leap day, byline, JSON-LD, history, scheduled visibility and expiry, private edit, relationship removal, source edits, alias with attribution, withdrawal, 11-article pagination, sitemap, GET/HEAD and API shutdown. Tested native submission validation, retry and duplicate reference on the shared handler. Mobile Edge 390px without scripts followed guide to article, reload, back, service and consultation. Authenticated Edge saved a private headline. First article response headers in 31 ms and 25,754 decoded bytes. Subsequent samples 26-153 ms on localhost. These are lab observations only.

- Database and API changes in db/migrations/005_editorial.sql, db/migrate.sh, packages/contracts/src/{editorial,index}.ts and apps/api/src/{editorial,app,main}.ts.
- Web changes under apps/web in next.config.ts, src/proxy.ts, src/lib/{editorial,public-seo,content,api,staff-session}.ts, src/components/{editorial,static-guide}.tsx, src/app/sitemap.ts, public home, guides, services, articles and admin/[id] pages, editor and action.
- Checks in scripts/verify-editorial.cjs, apps/api/test/editorial.test.cjs and apps/web/test/public-foundation.test.cjs.

## Milestone 2 open gates

Docker unavailable. Compose orchestration, shell migration runner, external host normalization, CDN withdrawal, search submission, crawl/index outcomes, field vitals, full keyboard and assistive technology review and the complete case/document permission matrix remain open. Check source destinations again at release. Confirm final production identity and article approval. No production writes or deployment. The pilot used two seeded editors and a compressed header. Its record and copy limits are superseded below.

## Milestone 3 · Separate Guides and Articles

Working tree based on bdf6b54. Next 16 App Router and standalone Node, Nest 11, MariaDB 11.4, numbered SQL migrations. Preserve the existing account grants, operational assignments, static URLs, canonical rules, analytics configuration and consultation handlers. The four static checklists stay prerendered. No database writes to operational content during migration. The seeded notice article remains a draft on initial migration. Migration 006 preserves the existing state of every record.

### Editing and incoming links

- Sign in through /staff/sign-in with an active admin account. Lists are /admin/guides and /admin/articles. Creation routes append /create. Saved editors append the immutable record ID. Preview and editing share an authenticated, uncached page.
- Read [the AI writing handoff](./EDITORIAL_HANDOFF.md). The external assistant and original MGA workflow were unavailable in this checkout. The documented interface is a human-reviewed Markdown paste. No other brand, credentials, scripts or automatic publishing are imported.
- Creation is an atomic draft, path reservation and audit insert. Retrying the same creation key and content returns the same ID. Another request with a reserved slug fails. The ID namespace fixes the type. Draft slugs also reserve their path. Published aliases redirect directly to the live revision only. Review prior reservations before attempting to reuse a discarded slug.
- The private preview shows the last saved body. Saving a pilot edit converts the structured sections to Markdown, preserving legacy heading IDs and reference placement. Existing released revisions stay untouched. Unpublished edits and scheduled releases remain separate. The article date is independent of visibility and defaults to the Dubai release day. Optional editorial notes and keyword planning stay out of the CMS.
- Public paths follow /guides/{slug} and /articles/{slug}. Each is owned by editorial and appears only in its own directory, the dynamic sitemap, and relevant approved placements. Each service detail can now show selected resources in its initial response. Service details therefore render per request. The service copy and preselected consultation CTA remain in their original sources. The homepage keeps selection inside its existing resources section. Verify a directory plus at least one contextual incoming link before approving each release. Author-supplied inline links are preserved as written and require manual review on rename or withdrawal.
- Direct requests resolve publication state in the Next proxy before rendering. The request header carries a random single-use handle and public query. The response data stays server-side. The process-local handoff is consumed once and expires after ten seconds, with at most 256 pending responses. A different worker repeats the uncached public read. Check worker affinity before using a split deployment. No cached public revision survives withdrawal for a subsequent request.
- Directory pages contain ten editorial records, with the four static guides also on the first guide page. The CMS uses twenty per page. Stable order for public lists is descending effective start and then ID. ?page=1 normalizes permanently and later valid pages self-canonicalize. Public summaries omit Markdown and source bodies. The sitemap requests paths and genuine modification dates only. It fails closed over 44,000 editorial URLs. Split into sitemap indexes before that point. Other bounds include 60,000 Markdown characters, 512 KiB editorial JSON, twelve selected records, forty displayed reciprocal results, twelve service placements and three featured records. Test high-volume queries, throttle settings and proxy timeouts before scaling further.

### Release and rollback

Run npm ci from the lockfile, then npm test, npm run typecheck and npm run build. Back up the database and record both image tags. Build with `docker compose build api web`, run `docker compose run --rm migrate` against the intended volume, confirm schema_migrations includes 006_editorial_sections.sql and verify the existing grant and pilot states before switching the matched API and web images. Run `docker compose up -d api web` and check both workspaces and the public URLs from outside the proxy. Keep shared caches disabled. No new environment secrets or role grants are required.

If rollback is needed, leave the additive columns and indexes in place. Before any new-format write the previous pair can read unchanged pilot data. Once Markdown or general IDs are saved, use a compatible pair or hold affected routes in maintenance while correcting the deployment. The older pilot cannot safely read every new revision. Do not reset volumes or overwrite later editorial or consultation data.

### File map

- db/migrations/006_editorial_sections.sql adds derived kind, creation key and indexes. apps/api/src/editorial.ts and main.ts implement the API and scoped parser. packages/contracts/src/editorial.ts and markdown.ts, the contracts manifest and package-lock.json define validation, Markdown and dependencies.
- apps/web/src/app/admin/[id] contains the lists, typed editor, form and actions. components/dashboard-layout.tsx, components/editorial.tsx and app/globals.css cover navigation, body and table rendering. lib/public-request.ts, lib/editorial.ts, proxy.ts and app/sitemap.ts handle request data and discovery. Public home, guide and article directories and service details consume these projections.
- apps/api/test/editorial.test.cjs, scripts/verify-editorial.cjs and scripts/editorial-forms.cjs cover validation and the fixture lifecycle. The previous local verification command still applies. Set PILOT_PLAYWRIGHT to exercise the browser portion. Use an isolated MariaDB server only.

Broader expansion of the existing public pages remains the next implementation batch.

### Local results · 24 December 2026

Windows, Node 24.21, standalone production Next.js 16.5.3, NestJS 11.2.14, MariaDB 11.4.5 and Edge via Playwright. Root npm test passed 12 tests. npm run typecheck, npm run build and git diff --check passed. The isolated verification runner applied 001–005, upgraded to 006 and repeated it, applied the migration grants and checked both typed creation forms. Each 6,248-byte Markdown body survived save, reopen, preview, validation failure, edit and release. The Dubai Land Department and RICS links were in their intended paragraphs in raw HTML and appeared once each with scripts disabled. Tested static and historical path collisions, repeated requests, wrong-section access, private edits, immediate backdating, independent scheduled first release, expiry, withdrawal, rename, sitemap and three article pages with 25 records. Rechecked pilot links, four static guides, no-store and outage responses, shared consultation intake validation and retry, and assignment checks. The fixture database and account were removed. First local article response headers took 28 ms with 25,772 decoded bytes. Subsequent header observations ranged from 13 to 42 ms. These local samples are not field vitals.

Docker was unavailable. Still open are Compose and the shell migration runner, production traffic, split-worker behavior, CDN and external URL checks, comprehensive keyboard and assistive technology review, case and document permission matrix, real-device and field vitals, crawl and indexing checks. No live content was created, published or submitted to search engines. Verify the assistant handoff with the upstream author before production use.

### Sidebar and social image uploads · 24 December 2026

The shared dashboard exposes Guides and Articles only to active admins, in both menus.

Apply 007_editorial_images.sql after 006 through db/migrate.sh and deploy matching API and web builds with the updated lockfile. The app needs SELECT and INSERT on editorial_images. Back up that table with the editorial revisions. Do not roll back to a version that only understands HTTPS image fields after attaching managed images.

Choose a file from the Social image control, review the preview, add descriptive alternative text and save. Selection uploads immediately through /admin/editorial/images. The API validates decoded JPEG, PNG or WebP up to 5 MiB and 25 megapixels, strips metadata and fits the image into a 1200 × 630 JPEG. Existing external HTTPS images remain supported. Remove detaches the image on save. Private replacements do not affect the current public revision. Unattached images and earlier versions remain in the database for now. Monitor storage and review unreferenced assets before any cleanup.

Only effective public revisions make /editorial-images/{name} available. The public guide and article metadata, X cards and JSON-LD reference the absolute image URL. Preview requires editorial access. Image responses are uncached and images are excluded from the page sitemap. External social networks can retain their own copies. Confirm production upload size limits and crawler access before deployment.

Changed dashboard-layout.tsx, editor.tsx, globals.css, public-seo.ts, web image route handlers, shared editorial contract, Nest editorial controller and social-image.ts, migration and grants, dependencies and tests. Windows standalone verification with MariaDB and Edge passed both sidebar links, file chooser, invalid content rejection, private preview, live JPEG dimensions, OG/X tags and 404 after withdrawal for both content types. All 14 tests, typecheck and production build passed. No deployment or live database changes.
