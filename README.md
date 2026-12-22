# PropExit

A Next.js and NestJS scaffold for Dubai property consultations and developer payment support. The public site covers sale and resale consultations, purchase consultations, grace-period requests, payment plan restructuring and developer settlement negotiations. The staff workspace receives and triages private enquiries.

## Run locally with Docker

Node.js 24 is only needed on the host for the setup helper. It writes randomly generated local credentials to an ignored `.env` file. If you only have Docker, run the helper inside a Node container instead.

```sh
node scripts/setup-local.mjs
docker compose up --build -d
docker compose ps -a
```

Docker-only setup in PowerShell:

```powershell
docker run --rm -v "${PWD}:/app" -w /app node:24-bookworm-slim node scripts/setup-local.mjs
docker compose up --build -d
```

- Website and consultation form at http://localhost:3100 and http://localhost:3100/consultation.
- Staff queue at http://localhost:3100/staff. Sign in with `STAFF_EMAIL` and `STAFF_PASSWORD` from your local `.env`.
- Admin and staff dashboards use database-backed accounts. The setup helper creates a random first admin through `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`. Sign in at http://localhost:3100/staff/sign-in; admins continue to `/admin` and staff continue to `/staff`.
- Migration `003_case_management.sql` adds clients, authoritative cases, notes, documents, follow-ups and proposals. Uploaded files use the private `case-documents` Docker volume mounted only by the API. Add approved virus/malware scanning before production use; the current local phase uses file type, size and content-signature validation.
- API readiness at http://localhost:3101/v1/health. The expected response is `{"status":"ok"}`.
- MariaDB is bound to `127.0.0.1:3308`. This matches the configured pilot dialect. The migration service applies versioned SQL once before the API starts.
- Optional phpMyAdmin. Run `docker compose --profile tools up -d phpmyadmin` and open http://localhost:8081.

Use sample data. A suggested smoke check is to submit a purchase consultation and an overdue payment request, then filter the staff queue, open a case, assign it and save a next action. Reload to confirm persistence. All Compose host ports are loopback-only. The named database volume persists through `docker compose down` and subsequent starts.

## Layout and scope

- `apps/web` contains public pages, local image assets, theme, scroll-progress elements, forms and the protected staff interface.
- `apps/api` contains validated intake, initial urgency routing, staff authentication, case persistence and audited triage updates.
- `packages/contracts` contains shared service identifiers, validation and DTO types.
- `db/migrations` contains the MySQL-compatible SQL. Add new versioned SQL for subsequent schema changes.
- Property and development context is private to the consultation request. There are no public unit records, search or matching features.

Initial triage captures one primary service per submission. Staff can filter by service, review the reported deadlines, set status and priority, assign a request to the pilot account and save a next action. The case model is the start of the broader blueprint. Multi-workstream case management, document handling, proposal review and a client portal are later implementation phases.

## Build and validate

```sh
npm ci
npm run typecheck
npm test
npm run build
```

The API stores cases and events transactionally. Requests carry an idempotency key and triage changes check the case version. The original dates and initial urgency reason remain in the case when staff update triage. For Compose, `db` holds persistent records and `migrate` uses separate credentials from the API.

## Before live use

This is a local scaffold. The staff account is an environment-configured pilot account. Set up named staff identities and MFA, production secrets, HTTPS with secure cookies, deployment and database backups, and test the live environment before accepting real cases. Approve the provider scope, website copy and policies, and use a named privacy contact and retention policy. The staff portal requires authentication and is excluded from indexing. The public form accepts no uploads.

The navy, amber and slate-teal tokens come from the PropExit theme. The logo mark uses the supplied artboard and both architectural photos are generated illustrative assets. The orbit, progress line and prism respond to section visibility and respect the device’s reduced-motion setting.

Local application URLs
Website: http://localhost:3100
Consultation form: http://localhost:3100/consultation
Staff portal: http://localhost:3100/staff
API health: http://localhost:3101/v1/health
phpMyAdmin: http://localhost:8081