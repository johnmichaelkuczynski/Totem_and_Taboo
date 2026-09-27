import { useState } from "react";
import { Link } from "wouter";
import { Activity, ArrowLeft, Clipboard, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { bookContent } from "@shared/book-content";

type Status = "pass" | "fail" | "not-tested";
type Check = { id: string; category: string; label: string; status: Status; detail: string };
type Report = { generatedAt: string; checks: Check[] };

const navTargets = ["section-1", "section-2", "section-7", "section-25", "section-33", "section-56"];
const readEndpoints = [
  { path: "/api/chat/history", label: "Chat history", field: "message" },
  { path: "/api/rewrites", label: "Rewrites", field: "rewrittenText" },
  { path: "/api/quizzes", label: "Quizzes", field: "quiz" },
  { path: "/api/study-guides", label: "Study guides", field: "studyGuide" },
  { path: "/api/student-tests", label: "Student tests", field: "test" },
] as const;

async function checkReadEndpoint(endpoint: typeof readEndpoints[number]): Promise<Check> {
  const base = { id: `read-${endpoint.label.toLowerCase().replaceAll(" ", "-")}`, category: "Read APIs", label: endpoint.label };
  try {
    const response = await requestWithTimeout(endpoint.path);
    if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) {
      return { ...base, status: "fail", detail: `GET ${endpoint.path} did not return a successful JSON response (HTTP ${response.status}).` };
    }
    const data: unknown = await response.json();
    if (!Array.isArray(data) || !data.every(item => item && typeof item === "object" &&
      typeof item.id === "number" && typeof item[endpoint.field] === "string")) {
      return { ...base, status: "fail", detail: `GET ${endpoint.path} returned an unexpected list shape. No response content was included in this report.` };
    }
    return {
      ...base, status: "pass",
      detail: `GET ${endpoint.path} returned a valid JSON list${data.length ? ` with ${data.length} item(s) matching the expected fields` : " (empty for this session)"}. No records were changed or included in this report.`,
    };
  } catch {
    return { ...base, status: "fail", detail: `GET ${endpoint.path} failed or timed out. No response content was included in this report.` };
  }
}

function browserChecks(): Check[] {
  const checks: Check[] = [];
  const sections = bookContent.sections;
  const ids = sections.map((section: { id: string }) => section.id);
  checks.push({
    id: "client-book", category: "Browser", label: "Browser book bundle",
    status: sections.length > 0 && sections.every((section: { id: string; content: string }) => section.id && section.content.trim()) ? "pass" : "fail",
    detail: `${sections.length} bundled sections have IDs and text. This checks data, not on-screen rendering.`,
  });
  checks.push({
    id: "client-navigation", category: "Browser", label: "Sidebar section references",
    status: new Set(ids).size === ids.length && navTargets.every(id => ids.includes(id)) ? "pass" : "fail",
    detail: "Checked the sidebar's six configured section IDs against bundled book data; clicks and scrolling were not exercised.",
  });
  for (const [id, label, storage] of [
    ["local-storage", "Local storage read access", () => window.localStorage],
    ["session-storage", "Session storage read access", () => window.sessionStorage],
  ] as const) {
    try {
      // Read only: never touch visitor IDs or other stored user data.
      void storage().length;
      checks.push({ id, category: "Browser", label, status: "pass", detail: "Storage metadata is readable. Writing and persistence were not tested." });
    } catch {
      checks.push({ id, category: "Browser", label, status: "fail", detail: "The browser denied storage read access. No data was changed." });
    }
  }
  const downloadAvailable = typeof Blob !== "undefined" &&
    typeof URL.createObjectURL === "function" &&
    "download" in document.createElement("a");
  checks.push({
    id: "browser-download", category: "Browser", label: "Browser download primitives",
    status: downloadAvailable ? "pass" : "fail",
    detail: downloadAvailable
      ? "Blob URLs and anchor downloads are available. No file was created or downloaded; PDF/print flows were not tested."
      : "One or more browser APIs used for file downloads are unavailable. PDF/print flows were not tested.",
  });
  checks.push({
    id: "browser-interactions", category: "Browser", label: "Interactive reading tools",
    status: "not-tested",
    detail: "Text selection, math rendering, playback, actual downloads/printing, microphone access, and browser permissions require separate manual checks.",
  });
  return checks;
}

async function requestWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7_000);
  try {
    return await fetch(url, {
      signal: controller.signal, credentials: "same-origin",
      headers: { Accept: "application/json" }, cache: "no-store",
    });
  } finally {
    clearTimeout(timeout);
  }
}

export default function Diagnostics() {
  const [report, setReport] = useState<Report | null>(null);
  const [busy, setBusy] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");

  async function run() {
    if (busy) return;
    setBusy(true);
    setCopyMessage("");
    const checks = browserChecks();
    let generatedAt = new Date().toISOString();
    try {
      const response = await requestWithTimeout("/api/diagnostics");
      if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) {
        throw new Error("endpoint unavailable");
      }
      const server: unknown = await response.json();
      if (!server || typeof server !== "object" || !("checks" in server) ||
          !Array.isArray(server.checks) || !("generatedAt" in server) ||
          typeof server.generatedAt !== "string" ||
          !server.checks.every((check: unknown) => check && typeof check === "object" &&
            "status" in check && ["pass", "fail", "not-tested"].includes(String(check.status)) &&
            "label" in check && typeof check.label === "string" &&
            "detail" in check && typeof check.detail === "string" &&
            "category" in check && typeof check.category === "string" &&
            "id" in check && typeof check.id === "string")) {
        throw new Error("invalid response");
      }
      generatedAt = server.generatedAt;
      checks.unshift(...server.checks as Check[]);
    } catch {
      checks.unshift({
        id: "server-unavailable", category: "Service", label: "Server diagnostics endpoint",
        status: "fail", detail: "Could not retrieve a valid diagnostics response within seven seconds. Server and database checks were not run; the endpoint may not yet be registered.",
      });
      checks.push({
        id: "server-skipped", category: "Service", label: "Server-side and generation checks",
        status: "not-tested", detail: "Server health, database availability, and backend route registration cannot be assessed without the diagnostics endpoint. Generation was not tested.",
      });
    }
    checks.push(...await Promise.all(readEndpoints.map(checkReadEndpoint)));
    setReport({ generatedAt, checks });
    setBusy(false);
  }

  async function copyReport() {
    if (!report) return;
    const text = [
      `Living Book diagnostics — ${report.generatedAt}`,
      ...report.checks.map(check => `[${check.status.toUpperCase()}] ${check.category} / ${check.label}: ${check.detail}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopyMessage("Report copied.");
    } catch {
      setCopyMessage("Clipboard unavailable. Select and copy the results manually.");
    }
  }

  const counts = report && {
    pass: report.checks.filter(check => check.status === "pass").length,
    fail: report.checks.filter(check => check.status === "fail").length,
    untested: report.checks.filter(check => check.status === "not-tested").length,
  };
  return (
    <main className="min-h-screen bg-background text-foreground p-4 sm:p-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to book
        </Link>
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold flex items-center gap-3"><Activity className="h-7 w-7" /> Diagnostics</h1>
          <p className="text-muted-foreground">
            Run read-only checks on demand. Passing checks confirm only the specific observation shown;
            they do not certify every feature. No content is created, and no generation or paid AI requests are sent.
          </p>
        </header>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={run} disabled={busy} data-testid="button-run-diagnostics">
            <Play className="h-4 w-4 mr-2" />{busy ? "Running checks…" : "Run checks"}
          </Button>
          {report && <Button variant="outline" onClick={copyReport} data-testid="button-copy-diagnostics">
            <Clipboard className="h-4 w-4 mr-2" />Copy report
          </Button>}
          {copyMessage && <span role="status" className="text-sm text-muted-foreground">{copyMessage}</span>}
        </div>
        {!report ? (
          <Card><CardContent className="py-8 text-sm text-muted-foreground">
            No checks have run yet. Use “Run checks” to inspect the current browser and server.
          </CardContent></Card>
        ) : (
          <>
            <div className="text-sm text-muted-foreground" role="status">
              Server snapshot: {new Date(report.generatedAt).toLocaleString()} · {counts?.pass} passed · {counts?.fail} failed · {counts?.untested} not tested
            </div>
            {Array.from(new Set(report.checks.map(check => check.category))).map(category => (
              <Card key={category}>
                <CardHeader><CardTitle className="text-lg">{category}</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {report.checks.filter(check => check.category === category).map(check => (
                    <div key={check.id} className="border-t pt-4 first:border-0 first:pt-0" data-testid={`check-${check.id}`}>
                      <div className="flex flex-wrap items-center gap-2 font-medium">
                        <Badge variant={check.status === "fail" ? "destructive" : check.status === "pass" ? "default" : "secondary"}>
                          {check.status === "not-tested" ? "Not tested" : check.status === "pass" ? "Pass" : "Fail"}
                        </Badge>
                        {check.label}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{check.detail}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </>
        )}
      </div>
    </main>
  );
}