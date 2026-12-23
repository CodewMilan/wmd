import { config } from "../config.ts";

export interface SonarGateResult {
  ok: boolean;
  status: string;
  reason: string;
}

interface ProjectStatusBody {
  projectStatus?: {
    status?: string;
    conditions?: Array<{ status?: string; metricKey?: string; actualValue?: string }>;
  };
}

function summarize(status: string, body: ProjectStatusBody, scope: string): string {
  const failing = (body.projectStatus?.conditions ?? [])
    .filter((c) => c.status === "ERROR")
    .map((c) => `${c.metricKey}=${c.actualValue}`);
  const detail = failing.length ? ` (failing: ${failing.join(", ")})` : "";
  return `SonarQube ${scope} gate ${status}${detail}`;
}

async function fetchProjectStatus(
  params: Record<string, string>,
  scope: string,
): Promise<SonarGateResult> {
  const url = new URL("/api/qualitygates/project_status", config.sonarHost);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${config.sonarToken}` },
  });
  if (!response.ok) {
    return { ok: false, status: "HTTP_ERROR", reason: `SonarQube HTTP ${response.status}` };
  }
  const body = (await response.json()) as ProjectStatusBody;
  const status = body.projectStatus?.status ?? "UNKNOWN";
  return { ok: status === "OK", status, reason: summarize(status, body, scope) };
}

/** Quality gate on the main branch's last analysis. */
export async function checkSonarGate(): Promise<SonarGateResult> {
  if (!config.sonarToken || !config.sonarProject) {
    if (config.dryRun) {
      return { ok: true, status: "OK", reason: "dry-run: SonarQube skipped because credentials are unset" };
    }
    return { ok: false, status: "NO_CREDS", reason: "SonarQube credentials missing; gate cannot pass" };
  }
  return fetchProjectStatus({ projectKey: config.sonarProject }, "main");
}

/** Quality gate for a specific pull request's SonarCloud analysis. */
export async function checkSonarPullRequestGate(pullRequest: string): Promise<SonarGateResult> {
  if (!config.sonarToken || !config.sonarProject) {
    return { ok: false, status: "NO_CREDS", reason: "SonarQube credentials missing; gate cannot pass" };
  }
  return fetchProjectStatus(
    { projectKey: config.sonarProject, pullRequest },
    `PR #${pullRequest}`,
  );
}

/** Number of unresolved issues on main, or null when Sonar cannot be reached. */
export async function countOpenIssues(): Promise<number | null> {
  const url = new URL("/api/issues/search", config.sonarHost);
  url.searchParams.set("componentKeys", config.sonarProject);
  url.searchParams.set("resolved", "false");
  url.searchParams.set("ps", "1");
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${config.sonarToken}` },
  });
  if (!response.ok) return null;
  const body = (await response.json()) as { total?: number; paging?: { total?: number } };
  return body.paging?.total ?? body.total ?? null;
}

/** Whether SonarCloud has produced an analysis for this PR yet. */
export async function pullRequestAnalysisExists(pullRequest: string): Promise<boolean> {
  const url = new URL("/api/project_pull_requests/list", config.sonarHost);
  url.searchParams.set("project", config.sonarProject);
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${config.sonarToken}` },
  });
  if (!response.ok) return false;
  const body = (await response.json()) as { pullRequests?: Array<{ key?: string }> };
  return (body.pullRequests ?? []).some((pr) => pr.key === pullRequest);
}
