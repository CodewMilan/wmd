import { config } from "../config.ts";

export async function checkSonarGate(): Promise<{ ok: boolean; reason: string }> {
  if (!config.sonarToken || !config.sonarProject) {
    if (config.dryRun) {
      return { ok: true, reason: "dry-run: SonarQube skipped because credentials are unset" };
    }
    return { ok: false, reason: "SonarQube credentials missing; gate cannot pass" };
  }

  const url = new URL("/api/qualitygates/project_status", config.sonarHost);
  url.searchParams.set("projectKey", config.sonarProject);
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${config.sonarToken}` },
  });
  if (!response.ok) {
    return { ok: false, reason: `SonarQube HTTP ${response.status}` };
  }
  const body = (await response.json()) as { projectStatus?: { status?: string } };
  const status = body.projectStatus?.status ?? "UNKNOWN";
  return {
    ok: status === "OK",
    reason: `SonarQube gate ${status}`,
  };
}
