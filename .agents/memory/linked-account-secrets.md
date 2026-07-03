---
name: Linked account secrets not injected
description: Why API keys visible in the Secrets panel can still be missing at runtime on Replit.
---

# "Linked Account Secrets" are not injected into the app

Symptom: user swears the API keys are in the Secrets panel (they show with a chain/link icon), yet the app fails every AI call and `process.env.THE_KEY` is empty at runtime.

Cause: clicking **"Link Account Secrets"** references account-level secrets but does NOT deliver them into this repl's runtime environment. `viewEnvVars({type:"secret"})` will NOT list them; only regular secrets (and Postgres/session ones) appear. A fresh `node -e "console.log(process.env.KEY)"` shows them MISSING.

**Fix:** re-add each key as a **regular secret** with its actual value. Use `requestEnvVar({requestType:"secret", keys:[...]})` to prompt the user for the values — this opens the proper input UI (there is no "activate keys in a command prompt" step; users sometimes ask for that).

**How to apply:** When keys "exist" but are missing at runtime, check for the chain icon. Confirm via `viewEnvVars` (won't list linked ones) and a runtime `process.env` probe. After the user adds real secrets, restart the workflow so the process picks them up.
