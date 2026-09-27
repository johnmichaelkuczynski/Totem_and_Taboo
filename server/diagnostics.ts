import type { Express } from "express";
import { pool } from "./db";
import { bookContent } from "@shared/book-content";

type Status = "pass" | "fail" | "not-tested";
type Check = { id: string; category: string; label: string; status: Status; detail: string };
type Report = { generatedAt: string; checks: Check[] };

const schemaTables = [
  "chat_messages", "instructions", "rewrites", "quizzes", "study_guides", "student_tests",
];
const navigationTargets = ["section-1", "section-2", "section-7", "section-25", "section-33", "section-56"];
// Known feature routes only. Route enumeration checks actual Express registrations at request time.
const featureRoutes = [
  ["Chat history", "GET", "/api/chat/history"],
  ["Rewrites list", "GET", "/api/rewrites"],
  ["Quizzes list", "GET", "/api/quizzes"],
  ["Study guides list", "GET", "/api/study-guides"],
  ["Student tests list", "GET", "/api/student-tests"],
  ["Chat", "POST", "/api/chat"],
  ["Instructions", "POST", "/api/instruction"],
  ["Rewrite", "POST", "/api/rewrite"],
  ["PDF generation", "POST", "/api/pdf"],
  ["Audio transcription", "POST", "/api/transcribe"],
  ["Passage explanation", "POST", "/api/passage-explanation"],
  ["Passage discussion", "POST", "/api/passage-discussion"],
  ["Quiz generation", "POST", "/api/generate-quiz"],
  ["Study guide generation", "POST", "/api/generate-study-guide"],
  ["Student test generation", "POST", "/api/generate-student-test"],
  ["Test submission", "POST", "/api/submit-test"],
  ["Podcast generation", "POST", "/api/generate-podcast"],
  ["Narration generation", "POST", "/api/generate-narration"],
  ["Chat clear", "DELETE", "/api/chat/clear"],
] as const;

// Only one DB diagnostic at a time; cache public results to bound database load.
let cached: Report | undefined;
let lastRun = 0;
let running: Promise<Report> | undefined;
const COOLDOWN_MS = 15_000;
const DB_TIMEOUT_MS = 3_000;

async function dbQuery(text: string) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      pool.query(text),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("timeout")), DB_TIMEOUT_MS + 250);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function registeredRoutes(app: Express): Set<string> {
  const routes = new Set<string>();
  // Express 4 exposes its registration stack here. Inspect metadata only; no handlers execute.
  for (const layer of app._router?.stack || []) {
    if (layer.route && typeof layer.route.path === "string") {
      for (const [method, enabled] of Object.entries(layer.route.methods)) {
        if (enabled) routes.add(`${method.toUpperCase()} ${layer.route.path}`);
      }
    }
  }
  return routes;
}

async function runChecks(app: Express): Promise<Report> {
  const checks: Check[] = [{
    id: "server", category: "Service", label: "Diagnostics endpoint",
    status: "pass", detail: "This server handled the diagnostics request.",
  }];

  const sections = bookContent.sections;
  const ids = sections.map((section: { id: string }) => section.id);
  checks.push({
    id: "book", category: "Book", label: "Bundled book content",
    status: bookContent.title.trim() && sections.length > 0 &&
      sections.every((section: { id: string; content: string }) => section.id && section.content.trim()) ? "pass" : "fail",
    detail: `${sections.length} bundled sections inspected for IDs and nonempty text. This does not verify rendering or editorial accuracy.`,
  });
  const missing = navigationTargets.filter(id => !ids.includes(id));
  checks.push({
    id: "navigation", category: "Book", label: "Table-of-contents targets",
    status: missing.length === 0 && new Set(ids).size === ids.length ? "pass" : "fail",
    detail: missing.length ? `${missing.length} configured navigation targets do not match book section IDs.` :
      "All six configured sidebar targets match unique bundled section IDs; clicking and scrolling were not tested.",
  });

  try {
    await dbQuery("SELECT 1 AS ok");
    checks.push({
      id: "database", category: "Storage", label: "Database read connection",
      status: "pass", detail: "A read-only SELECT 1 completed within the time limit. Writes were not tested.",
    });
    try {
      // Fixed SQL against known schema names; no request data or private rows are returned.
      const expressions = schemaTables.map(table => `to_regclass('public.${table}') IS NOT NULL AS "${table}"`).join(", ");
      const result = await dbQuery(`SELECT ${expressions}`);
      const available = schemaTables.filter(table => result.rows[0]?.[table] === true).length;
      checks.push({
        id: "schema", category: "Storage", label: "Application tables",
        status: available === schemaTables.length ? "pass" : "fail",
        detail: `${available} of ${schemaTables.length} expected tables are present. Table contents, permissions, and writes were not tested.`,
      });
    } catch {
      checks.push({
        id: "schema", category: "Storage", label: "Application tables",
        status: "fail", detail: "Could not inspect expected table availability within the time limit.",
      });
    }
  } catch {
    checks.push({
      id: "database", category: "Storage", label: "Database read connection",
      status: "fail", detail: "Read-only database query failed or timed out.",
    }, {
      id: "schema", category: "Storage", label: "Application tables",
      status: "not-tested", detail: "Table inspection skipped because the database read failed.",
    });
  }

  const routes = registeredRoutes(app);
  for (const [label, method, path] of featureRoutes) {
    const available = routes.has(`${method} ${path}`);
    checks.push({
      id: `route-${label.toLowerCase().replaceAll(" ", "-")}`,
      category: "Registered routes", label: `${label} (${method} ${path})`,
      status: available ? "pass" : "fail",
      detail: available
        ? "Express route is registered. Handler behavior and generation were not tested."
        : "Express route is not registered; this operation is unavailable at this path.",
    });
  }
  checks.push({
    id: "generation", category: "Operations", label: "Generation and other write operations",
    status: "not-tested",
    detail: "No chat, AI, transcription, PDF, podcast, narration, grading, or content-writing request was made. Route registration does not establish these operations work.",
  });
  return { generatedAt: new Date().toISOString(), checks };
}

/** Register in registerRoutes(app), before the HTTP server is returned. Public; sanitized; no user content. */
export function registerDiagnostics(app: Express): void {
  app.get("/api/diagnostics", async (_req, res) => {
    res.set("Cache-Control", "no-store");
    const now = Date.now();
    if (cached && now - lastRun < COOLDOWN_MS) {
      res.json(cached);
      return;
    }
    if (!running) {
      lastRun = now;
      running = runChecks(app).then(report => {
        cached = report;
        return report;
      }).finally(() => { running = undefined; });
    }
    try {
      res.json(await running);
    } catch {
      // Never send raw errors, queries, connection strings, or provider configuration.
      res.status(503).json({ error: "Diagnostics temporarily unavailable." });
    }
  });
}