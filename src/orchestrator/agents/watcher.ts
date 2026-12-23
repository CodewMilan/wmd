import { spawn } from "node:child_process";
import { config } from "../../config.ts";
import { resolveExecutable } from "../../executables.ts";
import { checkSonarGate, countOpenIssues } from "../../gate/sonar.ts";
import { runAcceptanceTests, runTargetTests } from "../../gate/tests.ts";
import { syncMain } from "../../tirion/invoke.ts";

export interface WatchResult {
  ok: boolean;
  reason: string;
  extra: Record<string, unknown>;
}

function headSha(): Promise<string> {
  return new Promise((resolve) => {
    const child = spawn(resolveExecutable("git"), ["rev-parse", "--short", "HEAD"], { cwd: config.rootDir });
    let stdout = "";
    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
    });
    child.on("close", () => resolve(stdout.trim() || "unknown"));
    child.on("error", () => resolve("unknown"));
  });
}

/**
 * Regression watch on main once the ticket queue is drained: re-run the app's
 * test suite and every shipped ticket's acceptance tests, and read the Sonar
 * gate and open-issue count on main. Findings are logged for the morning
 * report; nothing is changed.
 */
export async function watchMain(shippedAcceptance: string[]): Promise<WatchResult> {
  await syncMain();
  const sha = await headSha();
  const tests = await runTargetTests();
  const acceptance = await runAcceptanceTests(shippedAcceptance.filter((file) => file.startsWith("acceptance/")));
  const gate = await checkSonarGate();
  const openIssues = await countOpenIssues();

  const parts = [
    `main ${sha}`,
    tests.ok ? "test suite passed" : "test suite FAILED",
    acceptance.ok
      ? `shipped acceptance passed (${shippedAcceptance.length} tickets)`
      : "shipped acceptance FAILED",
    `Sonar main gate ${gate.status}`,
    openIssues === null ? "open issues unknown" : `${openIssues} open issues`,
  ];
  return {
    ok: tests.ok && acceptance.ok && gate.ok,
    reason: parts.join(" · "),
    extra: { sha, testsOk: tests.ok, acceptanceOk: acceptance.ok, sonarStatus: gate.status, openIssues },
  };
}
