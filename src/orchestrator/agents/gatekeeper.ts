import { checkSonarGate } from "../../gate/sonar.ts";
import { runAcceptanceTests, runTargetTests } from "../../gate/tests.ts";
import { config } from "../../config.ts";
import type { GateResult, WorkItem } from "../../types.ts";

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

  const sonar = await checkSonarGate();
  return {
    ok: sonar.ok,
    testsOk: true,
    acceptanceOk: true,
    sonarOk: sonar.ok,
    reason: sonar.reason,
  };
}
