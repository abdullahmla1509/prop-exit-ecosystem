# Public service catalogue

Baseline 19d61a5, local checkout, 2026-12-30. Next 16.5.3 App Router. The public header linked directly to /services. /#services and /services grouped five detail records under property and developer payments. The index is prerendered. Home and detail pages use server HTML with optional editorial resources. Canonical origin https://propexit.ae pending production confirmation, lowercase without trailing slash. These indexable pages are code-owned and release together with the header. The Nest editorial registry contributes separately to the sitemap. No database, publishing, proxy, analytics, protected route or intake changes. External SEO handoff files unavailable.

## Local changes and evidence

Under apps/web/src, lib/service-catalogue.ts supplies app/(public)/page.tsx, app/(public)/services/page.tsx and components/brand.tsx. components/service-ui.tsx renders directory cards. components/mobile-menu.tsx handles public disclosures. app/globals.css and app/(public)/services/hub.module.css style these surfaces.

Home and directory are the two contextual incoming pages for each existing detail. Header links repeat across public pages. All ten cards now link to dedicated pages. Keep card IDs for legacy directory anchors.

| Category | Directory destinations in display order |
| --- | --- |
| Property Consultations | /services/off-plan-consultations, /services/sale-resale-consultation, /services/distress-deal-consultations |
| Developer Payment Support | /services/payment-plan-restructuring, /services/developer-grace-period |
| Development & Project Issues | /services/development-consultations, /services/non-registration, /services/delayed-handover |
| Disputes & Settlements | /services/form-f-disputes, /services/settlement-negotiation |

Local working tree on 19d61a5, Node 24.21.0. npm test 14 passed, npm run typecheck and npm run build passed. Next start on loopback with empty editorial registry fixture. GET and HEAD 200, one H1, title and canonical for home, directory and five detail routes. Invented detail paths for the five fragments returned 404. Sitemap included directory and exactly five details. Parsed JSON-LD service URLs matched the existing routes. Single warm decoded HTML samples for home 75,211 bytes / 18 ms to headers and directory 99,641 bytes / 8 ms. These local observations are not field data.

Chrome via temporary Playwright Core checked labels, order, links, Home, All services, keyboard activation, Escape focus return, mobile targets, anchor arrivals and initial consultation selection. Tested 1280 and 390 px with scripts, 961 and 360 without scripts. Reload, Back and Forward checked on /services#form-f-disputes after navigation settled. No submissions. Existing detail titles, canonicals and five topic selections checked. Open release checks include deployed proxy and live registry, external crawl, assistive technology, cold and field performance, protected access and full fixture submission lifecycle. No deployment.

## Off-Plan Consultations, 2026-12-30

Working tree on dafeffd. The former Off-Plan Consultations page at /services/purchase-consultation remains server-rendered, indexable and self-canonical. The shared title in apps/web/src/lib/content.ts supplies the H1, breadcrumb, Service schema and lib/service-catalogue.ts entry. Incoming links from /#services, /services and both header menus retain the same destination. The directory summary remains unchanged. app/(public)/services/purchase.tsx retains situations, comparison, purchase-types, checklist, process and questions IDs. DLD project and initial sale references checked. No escrow, fee or deadline rules added.

Local Docker web rebuilt without dependencies. Root npm test (14 passed), typecheck and build passed. On port 3100 GET and HEAD 200, 64,147 decoded HTML bytes in one sample, one H1, matching canonical and OG URL, index/follow, Service ID and one sitemap URL. Guide and related service targets resolved. Chrome at 320 px without scripts and 390/1280 px with scripts, reduced motion, verified stage table, checklist, FAQ and purchase preselection via both CTAs. Table scroll stays inside its labelled region. No form submission, production deployment or field measurements.

### URL change following the initial page update

The canonical is now https://propexit.ae/services/off-plan-consultations. Next redirects /services/purchase-consultation permanently. Updated content.ts, next.config.ts, About, FAQ, How it works, static-guide.tsx and the editorial and publishing inventories. Local Docker rebuild verified GET/HEAD 308 then 200, Chrome campaign and #checklist preservation, updated home, directory, nav and guide links, canonical, schema and one sitemap entry. Root tests (14), typecheck and build passed. The purchase intake ID and guide URL remain unchanged. Production verification pending.

## Distress Deal Consultations, 2026-12-30

Base 4e999f1. The former /services#distress-deals enquiry card retains its ID. Home, directory, comparison and both public menus now link to /services/distress-deal-consultations. The canonical is https://propexit.ae/services/distress-deal-consultations. PropExit owns the server-rendered, indexable detail in services/distress.tsx and services/[slug]/page.tsx. Rebuild web with lib/content.ts and lib/service-catalogue.ts. The public ID is not an intake or CMS topic. Both buttons use /consultation (Initial consultation). No data migration. Updated public-foundation.test.cjs inventory.

Local Compose web rebuilt without dependencies. npm test 14 passed, typecheck and build passed. GET and HEAD 200, one H1, six distinct service titles and descriptions, Service schema, canonical, one sitemap entry, existing purchase 308 intact. First and repeat local samples 662 and 44 ms to headers, 54,020 decoded HTML bytes. DLD project enquiry and both Dubai law PDFs returned 200. Verified the two guides and four service targets. Chrome 320px without scripts, 390 and 1280px with scripts, reduced motion. Verified menu navigation, home link, directory fragment, checklist, table headers and horizontal arrow scrolling at 320px, notice disclosure and default form selection. No submission, production deployment, field measurements or external indexing checks.

## Development Consultations, 2026-12-30

Base bf50f84. Previously 404, now a server-rendered PropExit page with canonical https://propexit.ae/services/development-consultations. The legacy /services#development card retains its ID. Home, directory, comparison and public menus use the new URL. Non-Registration and Delayed Handover remain directory fragments. Rebuild web with services/development.tsx, services/[slug]/page.tsx, lib/content.ts and lib/service-catalogue.ts. No CMS publication, data migration or new intake topic. Both buttons use the standard /consultation flow.

Local Docker web rebuilt. Root tests (14 including updated public-foundation inventory), typecheck and build passed. GET and HEAD 200, 57,553 decoded HTML bytes, first and repeat local response headers at 402 and 25 ms. One H1, self-canonical, Service schema and single sitemap entry. Seven service details returned 200 with distinct metadata. Purchase redirect retained. DDA planning data, DLD project registration and status sources checked. Chrome 320px without scripts and 390/1280px with scripts and reduced motion. Checked home link, desktop/mobile menu navigation, directory anchors, keyboard table scrolling, checklist, disclosure and default form selection. No submission, production deployment, external indexing or field checks.

## Non-Registration, 2026-12-30

Base 40028a7. Previously 404. PropExit owns the server-rendered, indexable detail at https://propexit.ae/services/non-registration. Retained /services#non-registration. Home, directory, comparison, header menus, purchase.tsx and development.tsx link directly to the detail. Rebuild web with non-registration.tsx, services/[slug]/page.tsx, content.ts and service-catalogue.ts. No matching intake topic or CMS changes. Both CTAs use /consultation (Initial consultation).

Local Compose web rebuilt. Root tests (14 including updated public-foundation inventory), typecheck and build passed. GET and HEAD 200, 57,890 decoded HTML bytes, first and repeat local headers 361 and 30 ms. One H1, self-canonical, Service schema, single sitemap entry. Eight service pages returned 200 with distinct metadata. Purchase redirect preserved. Both DLD services and the Interim Property Register law returned 200. Chrome 320px without scripts, 390 and 1280px with scripts, reduced motion. Checked links, menu navigation, legacy anchor, checklist, FAQ, keyboard table scrolling and default form selection. No submission, deployment to production, external indexing or field verification.

## Delayed Handover, 2026-12-30

Base eab6b91. Formerly 404. PropExit owns the server-rendered indexable detail at https://propexit.ae/services/delayed-handover. Preserved /services#delayed-handover. Home, directory, comparison, public menus, purchase.tsx and development.tsx link directly. Rebuild web with delayed-handover.tsx, services/[slug]/page.tsx, lib/content.ts and lib/service-catalogue.ts. No new CMS or intake topic. Both buttons open /consultation (Initial consultation).

Local Compose web rebuilt. Root tests (14 including updated public-foundation inventory), typecheck and build passed. GET and HEAD 200, 55,024 decoded HTML bytes, first and repeat headers 321 and 37 ms locally. One H1, self-canonical, Service schema and single sitemap entry. Nine distinct service titles and descriptions and working purchase redirect. DLD project and disputes services and Resolution 6 of 2010 returned 200. Checked Article 7. Chrome 320px without scripts and 390/1280px with scripts, reduced motion. Checked menu links, legacy anchor, checklist, table headers and arrow scrolling, four timeline entries, disclosure and default form selection. No submission, production deployment, external indexing or field verification.

## Form F Disputes, 2026-12-30

Base 3edc370. Previously 404. PropExit owns the indexable server-rendered detail at https://propexit.ae/services/form-f-disputes. Home, directory cards and comparison, desktop and mobile menus link directly. Preserve /services#form-f-disputes. Rebuild web with services/form-f-disputes.tsx, services/[slug]/page.tsx, lib/content.ts, lib/service-catalogue.ts and components/service-ui.tsx. Removed the unused enquiry card fallback. Both CTAs open /consultation (Initial consultation). No CMS or intake changes.

Local Docker web rebuilt. Root tests (14 including updated public-foundation inventory), typecheck and build passed. GET and HEAD 200, 55,939 decoded HTML bytes, first and repeat headers 283 and 25 ms locally. One H1, self-canonical, Service schema, one sitemap entry, ten service pages with distinct metadata, purchase redirect intact. Verified DLD/RERA guide pages 7 and 13, DLD sale registration, disputes enquiry and local resale checklist. Broker participation and availability need transaction-specific confirmation. Chrome at 320px without scripts and 390/1280px with scripts, reduced motion. Verified menus, home link, ten directory cards, legacy fragment, checklist, table headers and keyboard scrolling, four steps, FAQ disclosure and form selection. No submission, production release, external indexing or field checks.

## Payment Rescheduling, 2026-12-30

Base 5397f7a. Renamed the public Payment plan restructuring record in lib/content.ts. lib/service-catalogue.ts now inherits the name. Updated services/payment-plan.tsx. Same server-rendered, indexable https://propexit.ae/services/payment-plan-restructuring and section IDs. Incoming from home, directory and header menus. Rebuild web together. Both CTAs retain payment-plan and the form label Payment plan restructuring. No intake or CMS changes.

Local Docker web rebuilt. Root npm test (14), typecheck and build passed. GET and HEAD 200, 64,316 decoded HTML bytes, first and repeat local headers 296 and 25 ms. Checked H1, schema, canonical, robots, sitemap once, ten service titles and descriptions, purchase redirect and published proposal guide. Chrome 320px without scripts and 390/1280px with scripts, reduced motion. Verified catalogue labels, navigation, table headers, caption, keyboard scrolling, all amounts and totals, anchors, FAQ and both CTA selections. DLD project and contractual enquiry pages returned 200. Article 11 verified using the indexed official PDF, direct PDF requests timed out twice. Recheck its availability at release. No submission, field measurements or production deployment.

## Developer Grace Periods, 2026-12-30

Base cdae107. Public name now shared by lib/content.ts and lib/service-catalogue.ts. Updated services/grace.tsx in place. Same indexable server-rendered https://propexit.ae/services/developer-grace-period and section anchors. Incoming from home, directory and both public menus. Rebuild web together. Both buttons keep grace-period and the Developer grace period intake label. Existing CMS relationship supplies the published request guide.

Local Docker web rebuilt. Root tests (14), typecheck and production build passed. GET and HEAD 200, 62,084 decoded HTML bytes, first and repeat local headers 293 and 30 ms. Checked H1, schema, canonical, robots, sitemap once, ten service pages, purchase redirect and guide links. Chrome 320px without scripts and 390/1280px with scripts, reduced motion. Verified catalogue labels, anchors, table headings, arrow scrolling, three date labels, four steps, FAQs and form preselection. Both DLD enquiry links returned 200. Article 11 checked in indexed official text. Direct PDF and HTML requests timed out, recheck availability at release. No submission, production release or field measurements.

## Settlement Discussions, 2026-12-30

Base 2af274f. Public service renamed and moved from Developer payment support to Disputes & Settlements in lib/content.ts. lib/service-catalogue.ts inherits the title. Updated services/settlement.tsx in place. Same server-rendered indexable https://propexit.ae/services/settlement-negotiation, incoming home, directory and public menu URLs, existing section IDs and settlement intake topic. Rebuild web together.

Local Docker web rebuilt. Root tests (14), typecheck and build passed. GET and HEAD 200, 66,865 decoded HTML bytes, first and repeat local headers 284 and 23 ms. Verified H1, Service schema, canonical, robots, sitemap once, all ten service details, purchase redirect, payment notice guide and related links. Both official sources returned 200. Chrome 320px without scripts and 390/1280px with scripts, reduced motion. Verified catalogue labels, comparison headers and four rows, horizontal arrow scrolling, four steps, checklist, FAQ links and both CTA selections (Settlement negotiation). No submission, production deployment or field checks.
