# Hostinger release packaging

Connect both apps to GitHub main with automatic deployments, Node 24.x, npm,
repository root `./`, and build dependencies installed. The shared command
`npm run build` builds and packages both apps. To build only one, use the
corresponding command below. Build on the target platform for native modules.

| App | App-specific command | Output directory | Entry relative to output |
| --- | --- | --- | --- |
| NestJS | `npm run build:api` | `apps/api/dist` | `main.js` |
| Next.js preset | `npm run build:web` | `apps/web/.next` | Automatic (no entry override) |

The NestJS entry is `apps/api/dist/main.js` from the repository root.
Preserve its entire sibling node_modules directory. The npm workspace build
alone compiles TypeScript but does not package dependencies. Tests compile
separately to avoid loading two copies of NestJS.

For a standalone Node server deployment, the web artifact root is
`apps/web/.next/standalone` and its entry is `apps/web/server.js`.
Deploy the whole tree including root dependencies and the nested
`apps/web/public` and `apps/web/.next/static`. The automatic Next.js preset
does not by itself prove which entry Hostinger launches. Check runtime logs
and the active process command before changing the preset. Keep the platform port.

## Verification

Run `npm run build`, `npm test`, `npm run typecheck` and `npm run smoke:release`
from the root with local DB_HOST, DB_PORT, DB_NAME, DB_USER and DB_PASSWORD
for a migrated test database. The smoke test copies each artifact outside
the checkout, rejects symlinks, starts the nested web server against an
unavailable API, verifies a rendered heading, CSS and brand image, then
starts the API and checks the exact health response. No public routes,
incoming links or database records change.

After each push confirm the same commit succeeded for both apps in hPanel.
Check GET /v1/health on the temporary API for HTTP 200 and {"status":"ok"}
and GET https://propexit.ae/ for HTTP 200, rendered HTML and working CSS.
If a release fails, restore the previous working deployment for that app
and inspect build and runtime logs before retrying.
