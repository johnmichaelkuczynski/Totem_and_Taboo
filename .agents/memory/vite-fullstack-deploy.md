---
name: Vite fullstack deploy pitfalls
description: Why a Vite+Express (esbuild-bundled) app can build fine but serve a blank white page / crash-loop in production on Replit.
---

# Vite + Express production deploy pitfalls

This stack: `vite build && esbuild server/index.ts --format=esm --outdir=dist` produces `dist/index.js` (ESM, because package.json has `"type": "module"`) plus `dist/public/` (client build incl. index.html). Dev uses `tsx server/index.ts`.

Two independent failure modes seen together, both crash-loop the deployment with healthcheck 500s:

1. **Run command targets a non-existent file.** `.replit` had `run = ["node", "./dist/index.cjs"]` but the build emits `dist/index.js`. `.cjs` and `.js` are NOT interchangeable. Symptom: `Error: Cannot find module '.../dist/index.cjs'` + `MODULE_NOT_FOUND`, exit status 1.

2. **NODE_ENV not set → server runs in dev mode in production.** `server/index.ts` chooses `setupVite(app)` vs `serveStatic(app)` via `app.get("env") === "development"`, which is `"development"` unless `NODE_ENV=production`. If unset, production tries to run the Vite dev middleware and fails with `[vite] Pre-transform error: Failed to load url /src/main.tsx` → exit 1 → blank white page + crash loop. The `package.json` `start` script already had `NODE_ENV=production node dist/index.js`, but the `.replit` deploy run command did NOT — it must set it too.

**Fix:** set deploy run command to `["bash", "-c", "NODE_ENV=production node dist/index.js"]` (env var needs a shell wrapper since deployConfig run is argv, not a shell string). Build stays `["npm","run","build"]`.

**Why:** deployConfig run is exec-style argv, so `KEY=val binary` inline env assignment only works via `bash -c`.

**How to apply:** Cannot edit `.replit` directly (blocked) — use the deployment skill's `deployConfig({deploymentTarget, build, run})`. Deploy config changes only take effect on the NEXT republish.

**How to verify prod build locally without the dev workflow fighting for port 5000** (server hardcodes `const port = 5000`, bundled as `5e3`): copy the bundle into `dist/` (so node_modules and the `import.meta.dirname/public` path resolve), sed-replace the port, run it: `sed 's/5e3/5099/' dist/index.js > dist/prodtest.js; NODE_ENV=production node dist/prodtest.js`. A correct prod boot returns HTTP 200 and the HTML references `/assets/index-*.js` (built), NOT `/src/main.tsx` or `/@vite/client` (dev). Running the copy from `/tmp` fails module resolution for external packages — keep it in the project tree.

**Custom domain vs deployment health are separate.** A healthy deploy can serve fine at `*.replit.app` while the custom domain shows Replit's "This app isn't live yet" 404 placeholder — that means the custom domain isn't linked/verified to the active deployment (DNS A + TXT records), a UI/registrar step, not an app bug. Always test the `.replit.app` URL to distinguish app failure from domain-linking failure.
