import { readdir, readFile } from "node:fs/promises";
import { config } from "./config.ts";
import { startDashboard } from "./dashboard/server.ts";
import { assertLiveEnv, MissingEnvError } from "./env.ts";
import { loadCursor, loadProgress } from "./orchestrator/checkpoint.ts";
import { loadQueue } from "./orchestrator/queue.ts";
import { runLoop } from "./orchestrator/loop.ts";
import { writeMorningReport } from "./report/morning.ts";
import { runPreflight } from "./preflight.ts";

async function latestRunId(): Promise<string | null> {
  try {
    const names = (await readdir(config.runsDir)).filter((name) => name.startsWith("run-")).sort();
    return names.at(-1) ?? null;
  } catch {
    return null;
  }
}

async function status(): Promise<void> {
  const cursor = await loadCursor("none");
  const progress = await loadProgress();
  const queue = await loadQueue();
  console.log(JSON.stringify({ cursor, progress, queueCount: queue.items.length }, null, 2));
}

async function report(): Promise<void> {
  const cursor = await loadCursor("none");
  const runId = cursor.runId !== "none" ? cursor.runId : await latestRunId();
  if (!runId) {
    console.error("no run found");
    process.exitCode = 1;
    return;
  }
  const path = await writeMorningReport(runId);
  console.log(await readFile(path, "utf8"));
}

async function preflight(): Promise<void> {
  const result = await runPreflight();
  for (const check of result.checks) {
    const status = check.ok ? "✓" : "✗";
    console.log(`${status} ${check.name}: ${check.detail}`);
  }
  if (!result.ok) {
    process.exitCode = 1;
  }
}

const command = process.argv[2] ?? "start";

function failFastEnv(): boolean {
  try {
    assertLiveEnv();
    return true;
  } catch (error) {
    if (error instanceof MissingEnvError) {
      console.error(`startup aborted: ${error.message}`);
      console.error("Set these in .env (loaded via --env-file-if-exists) before a live run.");
      process.exitCode = 1;
      return false;
    }
    throw error;
  }
}

if (command === "start") {
  if (!failFastEnv()) {
    // missing env named above; do not start
  } else {
    const runId = await runLoop({ resume: false });
    console.log(`run complete: ${runId}`);
  }
} else if (command === "resume") {
  if (!failFastEnv()) {
    // missing env named above; do not resume
  } else {
    const runId = await runLoop({ resume: true });
    console.log(`resume complete: ${runId}`);
  }
} else if (command === "status") {
  await status();
} else if (command === "report") {
  await report();
} else if (command === "preflight") {
  await preflight();
} else if (command === "dashboard") {
  const port = Number(process.env.MOONLIGHTER_DASHBOARD_PORT ?? process.argv[3] ?? 4317);
  const { port: actual } = await startDashboard(port);
  console.log(`dashboard live at http://localhost:${actual}  (Ctrl+C to stop)`);
  // Keep the process alive; the server holds the event loop open.
} else {
  console.error("usage: moonlighter start|resume|status|report|preflight|dashboard");
  process.exitCode = 1;
}
