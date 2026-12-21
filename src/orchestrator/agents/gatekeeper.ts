import { runAcceptanceTests, runTargetTests } from "../../gate/tests.ts";
import { config } from "../../config.ts";
import type { GateResult, WorkItem } from "../../types.ts";

/**
 * Local gate: existing tests + the ticket's acceptance tests. The SonarQube
 * gate runs later on the pull request (the integrate phase), because SonarCloud
 * analyzes the PR, not loose local state. Nothing reaches main until that PR
 * gate is green.
 */
export async function gatekeeper(item: WorkItem): Promise<GateResult> {
  if (config.dryRun) {
    return {
      ok: true,
      testsOk: true,
      acceptanceOk: true,
      sonarOk: true,
      reason: "dry-run: gate treated as green",
    };
  }

  const tests = await runTargetTests();
  if (!tests.ok) {
    return {
      ok: false,
      testsOk: false,
      acceptanceOk: false,
      sonarOk: false,
      reason: `existing tests failed:\n${tests.output.slice(-2000)}`,
    };
  }

  const acceptance = await runAcceptanceTests(item.acceptanceTests);
  if (!acceptance.ok) {
    return {
      ok: false,
      testsOk: true,
      acceptanceOk: false,
      sonarOk: false,
      reason: `acceptance tests failed:\n${acceptance.output.slice(-2000)}`,
    };
  }

  return {
    ok: true,
    testsOk: true,
    acceptanceOk: true,
    sonarOk: true,
    reason: "local tests + acceptance passed (Sonar gate runs on the PR)",
  };
}
