import { resolve } from "node:path";

function num(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;
  const value = Number(raw);
  return Number.isFinite(value) ? value : fallback;
}

export const config = {
  rootDir: resolve(process.cwd()),
  targetDir: resolve(process.cwd(), process.env.MOONLIGHTER_TARGET_DIR ?? "./target"),
  ticketsDir: resolve(process.cwd(), "tickets"),
  stateDir: resolve(process.cwd(), "state"),
  runsDir: resolve(process.cwd(), "runs"),
  maxAttempts: num("MOONLIGHTER_MAX_ATTEMPTS", 3),
  maxFiles: num("MOONLIGHTER_MAX_FILES", 8),
  spendCapUsd: num("MOONLIGHTER_SPEND_CAP_USD", 8),
  dryRun: process.env.MOONLIGHTER_DRY_RUN === "1",
  omegaModel: process.env.OMEGA_MODEL ?? "openai:gpt-4o-mini",
  sonarToken: process.env.SONAR_TOKEN ?? "",
  sonarHost: process.env.SONAR_HOST_URL ?? "https://sonarcloud.io",
  sonarOrg: process.env.SONAR_ORGANIZATION ?? "",
  sonarProject: process.env.SONAR_PROJECT_KEY ?? "",
  baseBranch: process.env.MOONLIGHTER_BASE_BRANCH ?? "main",
  mergeMethod: (process.env.MOONLIGHTER_MERGE_METHOD ?? "squash") as "squash" | "merge" | "rebase",
  // How long to wait for SonarCloud's PR analysis before giving up (ms).
  sonarPollTimeoutMs: num("MOONLIGHTER_SONAR_POLL_TIMEOUT_MS", 600_000),
  sonarPollIntervalMs: num("MOONLIGHTER_SONAR_POLL_INTERVAL_MS", 10_000),
  sonarRetriggerMs: num("MOONLIGHTER_SONAR_RETRIGGER_MS", 150_000),
  // After the queue drains, keep watching main until the run has lasted this long.
  minRunMs: num("MOONLIGHTER_MIN_RUN_MINUTES", 0) * 60_000,
  // Stop picking new tickets after this long (0 = no limit); the current one finishes.
  maxRunMs: num("MOONLIGHTER_MAX_RUN_MINUTES", 0) * 60_000,
  watchIntervalMs: num("MOONLIGHTER_WATCH_INTERVAL_MINUTES", 10) * 60_000,
};

export function nowIso(): string {
  const date = new Date();
  const offsetMin = -date.getTimezoneOffset();
  const sign = offsetMin >= 0 ? "+" : "-";
  const abs = Math.abs(offsetMin);
  const hh = String(Math.floor(abs / 60)).padStart(2, "0");
  const mm = String(abs % 60).padStart(2, "0");
  const pad = (n: number, w = 2) => String(n).padStart(w, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}${sign}${hh}:${mm}`;
}

export function runIdFrom(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `run-${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}`;
}
