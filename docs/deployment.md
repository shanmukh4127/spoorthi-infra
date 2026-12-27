# Shared Spoorthy / Tejas server

The repository includes a self-hosted Node.js server. Adding the code does **not** deploy it to the internet. Static-only hosting cannot run the database or upload endpoints.

## Render-only deployment

Use the existing Render web service to serve both brand sites, the shared admin dashboard, APIs, uploads, and SEO files from a single origin.

| Render setting | Value |
| --- | --- |
| Build command | `npm ci --include=dev && npm run build` |
| Start command | `npm start` |
| Health check path | `/healthz` |
| Public origin before the domain purchase | `PUBLIC_ORIGIN=https://spoorthi-infra.onrender.com` |
| Node bind address | `HOST=0.0.0.0` |
| Production mode | `NODE_ENV=production` |
| SQLite and uploads | Set `SPOORTHI_DATA_DIR` to the existing persistent disk mount. For a new mount, use `/var/data` for both settings. |

Keep the production admin credentials in Render's environment. Render supplies `PORT`. Verify the disk and data directory before deploying. If changing storage, back up the current database and uploads and restore them together at the target mount. Attaching a disk or saving environment changes can trigger a deploy. A fresh empty directory loads the site seed and contains none of the existing live enquiries or uploads.

After deploying, test both public contact pages under the Render hostname. Confirm one labeled submission for each brand in the authenticated inbox. Verify an uploaded test image and both enquiry records after an authorized restart, then check `/healthz`, `/robots.txt`, `/sitemap.xml`, and canonical project URLs. Verify a backup by restoring a copy in a separate directory.

When the client buys the domain, configure it under Render Custom Domains, verify HTTPS, and update `PUBLIC_ORIGIN` to the final HTTPS origin. Recheck admin sign-in, forms, SEO URLs, and uploads from that domain.

## Local setup

Use Node.js 24.13 or later. Node's built-in SQLite currently emits an experimental-feature warning. No hosted database account or paid service is required.

For the usual laptop workflow, run `npm run dev`. Vite now starts the shared public-data service automatically. The Spoorthi home page's three featured cards, collection and detail pages work without an administrator account. `npm run preview` also includes the local data service after a build. Neither command enables a demo password.

Administrator setup is optional for public viewing:

For password-free laptop administration, run `npm run dev` in development mode and use `localhost:5173/admin` (or the loopback IP on port 5173). Enter the configured administrator username; a password is not required in this mode. An incorrect username is rejected, and the server issues a session cookie only after a matching username. Local development login is available only when both socket addresses are loopback, the Host matches that port, and no forwarding or cross-site headers are present. Saves and uploads still require the session CSRF token and matching Origin. This convenience is never enabled by `npm run preview` or the standalone server, including production; those require the credentials below. LAN access and other ports require normal sign-in. Signing out clears the session and returns to the username gate.

1. Run `npm ci` (and `npm run build` if using the built app).
2. Run `npm run admin:hash` in an interactive terminal. Enter a unique password of at least 14 characters; input is hidden. Copy the resulting scrypt hash, not the password.
3. Copy `.env.example` to `.env`. Set your own `SPOORTHI_ADMIN_USERNAME` and `SPOORTHI_ADMIN_PASSWORD_HASH`. There is no default administrator or production password.
4. For the full local app, keep `PUBLIC_ORIGIN=http://localhost:3001`, `NODE_ENV=development`, and run `npm start`. Visit that origin. Node serves the frontend, APIs and uploaded images.
5. Alternatively, run `npm run dev` alone for Vite hot reload. It reads the same server-only `.env` credentials and data directory and serves `/api` and `/uploads` within the Vite process. No separate server on port 3001 is required. Local API writes accept the actual localhost/127.0.0.1 port, including Vite's alternate port if the preferred one is occupied. For a phone accessing the laptop over the LAN, configure `PUBLIC_ORIGIN` to the actual LAN origin.

Production startup refuses missing administrator configuration. Local viewing remains available without credentials, while admin endpoints show a setup message and reject reads/writes/uploads. Credentials and sessions are never embedded in the client bundle or saved in localStorage. The old `admin / 123` demo login has been removed.

## Production setup still required

Choose one Node-capable server or container host with a persistent disk. Configure these server-only environment variables:

- `NODE_ENV=production`
- `PUBLIC_ORIGIN=https://your-exact-domain.example` without a trailing slash
- `SPOORTHI_ADMIN_USERNAME` and `SPOORTHI_ADMIN_PASSWORD_HASH`
- `SPOORTHI_DATA_DIR` as an absolute path on a writable persistent disk
- `HOST=127.0.0.1` behind a host proxy, or `0.0.0.0` inside a private container network
- `PORT=3001` or the chosen internal port

Terminate HTTPS at a reverse proxy and forward the website, `/api`, and `/uploads` to Node. Keep the Node port private. Production sessions use Secure, HttpOnly, SameSite=Strict cookies, so plain HTTP is insufficient. The server verifies the exact Origin and a session CSRF token for admin writes. Preserve those headers in the proxy.

For example, after configuring the domain and DNS, a Caddy reverse proxy can use:

```caddy
your-domain.example {
    reverse_proxy 127.0.0.1:3001
}
```

The Dockerfile builds the frontend and runs Node as a non-root user. Mount a persistent volume at `/app/storage`; supply credentials and origin at runtime. `.env` must not be baked into the image. Docker build and public deployment have not been performed by this change.

## Persistence, migration and backup

On the first start with a new data directory, the server reads `src/data/adminDatabase.json` and merges saved projects with the static concept catalogs. Existing saved projects are preserved. Review the seed before a public launch: existing enquiry records and profile content may be illustrative. Startup never rewrites the source JSON. Subsequent starts use SQLite rather than re-importing seed data. Old browser-only changes are not automatically trusted or imported; retain/export any browser-only records before switching.

`SPOORTHI_DATA_DIR` contains `workspace.sqlite`, SQLite WAL/SHM companion files, and the `uploads/` directory. Back up this whole directory together. For a simple consistent backup, stop Node, copy the entire directory, then restart. Restore the full directory to the configured volume; keep backups private and test restoration.

New uploads use authenticated endpoints, server-generated names, PNG/JPEG/WebP signature validation and an 8 MB limit. They live outside `dist`, so frontend rebuilds do not remove them. Keep existing `public/assets/projects/` assets in the deployment too, because older records can reference them. Portfolio media URLs are public, not confidential storage. Deleting a record retains uploaded files to avoid breaking other projects.

This is a single-instance SQLite/filesystem design. Ephemeral/serverless disks and independent replicas are unsupported; they need a deliberate shared database/storage deployment.

Draft and deleted records are excluded on the server before public responses are sent. Static studies have persisted overrides, so unpublishing/deleting one cannot revive it via a static fallback. Home, collection and detail pages read the public response. Service failure shows an unavailable state rather than publishing browser-local copies. Revision checks prevent an older admin session from overwriting newer saved data. On a conflict/save failure, the UI provides a recovery copy and requires reloading saved data.

Sessions last eight hours and expire on a server restart. Restart after changing the configured password hash to revoke sessions. Login attempts are limited by the connecting IP; behind a proxy, that is normally the proxy's address, so the limit is shared. Add per-client throttling at the proxy if needed. Do not blindly trust user-supplied forwarding headers.

## Verification and remaining boundaries

Run `npm run lint`, `npm run build`, and `npm run test:server`. Tests use isolated temporary databases and cover authentication, CSRF/origin, throttling, publication, uploads, concurrent revisions and restart persistence. The saved seed is checked for changes.

Contact forms submit to the shared enquiry inbox. Optional email notifications, consultation scheduling and approved public content are described in [launch readiness](launch-readiness.md). Public deployment and real email delivery still require the host and business configuration.

## Vercel frontend with the existing persistent Node backend

The frontend can be served by Vercel, but `server/start.mjs` must run separately on a Node-capable host with persistent storage. Vercel's static Vite output does not run the local Vite API plugin. Without a backend connection, `/api/public/projects` returns an error and the public project lists correctly remain unavailable. Do not replace that response with a static catalog: it would bypass saved Draft/deleted publication overrides.

The committed `vercel.json` sends page HTML, the matching JavaScript and CSS bundles, API calls, uploads, and SEO endpoints to the Render backend. Keeping the page and its bundles on one origin avoids version mismatches during independent deploys. Vercel serves static portfolio media.

To change the backend connection, set `SPOORTHI_BACKEND_ORIGIN` to the new backend's HTTPS origin (no path, credentials, query, or fragment), then run:

```powershell
node scripts/configure-vercel-backend.mjs
```

Alternatively pass the HTTPS origin as the script's first argument. The script generates the proxy routes in `vercel.json`. Review and commit the configuration before deploying.

Use Vercel's Vite preset, build command `npm run build`, and output `dist`. Build and deploy the same revision on Render so the Node server can serve the HTML and its bundles from `dist`. Configure production credentials, persistent `SPOORTHI_DATA_DIR`, and `PUBLIC_ORIGIN` as the exact public frontend origin. Keep Origin and CSRF checks enabled. Preserve request Origin, cookies, CSRF headers, and response Set-Cookie in any additional proxy. Public project and admin responses use `Cache-Control: no-store` so they reflect publication changes.

Migrate the local SQLite workspace and `uploads/` together if existing locally added projects must appear online. Do not commit storage or copy administrator/enquiry data into a public JSON snapshot. Keep required legacy `public/assets/projects/` assets with the frontend build. The initial source seed is used only for a new empty backend database; it is not the same as the current local SQLite workspace.

After a separately approved deployment, verify:

- Direct navigation and refresh on a published project return that project's metadata. Check the public `/sitemap.xml`, `/robots.txt`, and `/healthz`. Missing routes and assets should return errors.
- `/api/public/projects` returns JSON with the intended published records; Draft/deleted and homepage-disabled projects stay excluded from their intended surfaces.
- Every selected homepage project has its own 2D, 3D, and final-output scroll story at phone and desktop widths. Reduced-motion mode exposes the reading view.
- Uploaded images load through `/uploads`, and admin login/save/upload/logout retain session, CSRF, and publication behavior.
