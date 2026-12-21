import { config } from "./config.ts";

/**
 * Required environment variables for a live run. Dry-run and offline commands
 * (status/report/preflight) do not need secrets, so they are validated only
 * when actually starting or resuming a live run.
 *
 * Values are NEVER printed. Only variable NAMES appear in error messages.
 */
const LIVE_REQUIRED = [
  "SONAR_TOKEN",
  "SONAR_ORGANIZATION",
  "SONAR_PROJECT_KEY",
  "GITHUB_TOKEN",
  "OMEGA_MODEL",
] as const;

export class MissingEnvError extends Error {
  constructor(public readonly missing: string[]) {
    super(`Missing required environment variables: ${missing.join(", ")}`);
    this.name = "MissingEnvError";
  }
}

function isBlank(value: string | undefined): boolean {
  return value === undefined || value.trim() === "";
}

/**
 * Throws MissingEnvError (naming the empty vars, never their values) if any
 * required variable for a live run is unset or blank. No-op in dry-run.
 */
export function assertLiveEnv(): void {
  if (config.dryRun) return;
  const missing = LIVE_REQUIRED.filter((name) => isBlank(process.env[name]));
  if (missing.length > 0) {
    throw new MissingEnvError(missing);
  }
}
