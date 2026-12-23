import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import { config } from "../config.ts";
import { resolveExecutable } from "../executables.ts";
import { checkSonarPullRequestGate, pullRequestAnalysisExists } from "./sonar.ts";
import type { IntegrateResult, WorkItem } from "../types.ts";

function run(
  command: "git" | "gh",
  args: string[],
): Promise<{ code: number; stdout: string; stderr: string }> {
  return new Promise((resolve) => {
    // git is allowlisted; gh is resolved from known locations too.
    const executable =
      command === "git" ? resolveExecutable("git") : resolveGh();
    const child = spawn(executable, args, { cwd: config.rootDir, env: process.env });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (c) => (stdout += String(c)));
    child.stderr.on("data", (c) => (stderr += String(c)));
    child.on("close", (code) => resolve({ code: code ?? 1, stdout, stderr }));
    child.on("error", (e) => resolve({ code: 1, stdout, stderr: e.message }));
  });
}

function resolveGh(): string {
  for (const p of ["/opt/homebrew/bin/gh", "/usr/local/bin/gh", "/usr/bin/gh"]) {
    if (existsSync(p)) return p;
  }
  throw new Error("gh was not found in allowlisted install locations");
}

async function pushBranch(branch: string): Promise<{ ok: boolean; reason: string }> {
  const push = await run("git", ["push", "-u", "origin", branch, "--force-with-lease"]);
  if (push.code !== 0) {
    return { ok: false, reason: `git push failed: ${push.stderr.slice(-500)}` };
  }
  return { ok: true, reason: "pushed" };
}

async function openPullRequest(
  item: WorkItem,
  branch: string,
): Promise<{ ok: boolean; reason: string; number?: number; url?: string }> {
  // Reuse an existing PR for this branch if one is already open.
  const existing = await run("gh", [
    "pr",
    "list",
    "--head",
    branch,
    "--state",
    "open",
    "--json",
    "number,url",
  ]);
  if (existing.code === 0 && existing.stdout.trim()) {
    try {
      const prs = JSON.parse(existing.stdout) as Array<{ number: number; url: string }>;
      if (prs[0]) return { ok: true, reason: "reused open PR", number: prs[0].number, url: prs[0].url };
    } catch {
      /* fall through to create */
    }
  }

  const created = await run("gh", [
    "pr",
    "create",
    "--base",
    config.baseBranch,
    "--head",
    branch,
    "--title",
    `${item.id}: ${item.title}`,
    "--body",
    `Automated by Moonlighter. Built by Tirion.\n\nMerges only if the SonarCloud PR quality gate is green.`,
  ]);
  if (created.code !== 0) {
    return { ok: false, reason: `gh pr create failed: ${created.stderr.slice(-500)}` };
  }
  // gh prints the PR URL; derive the number from it.
  const url = created.stdout.trim().split("\n").filter(Boolean).at(-1) ?? "";
  const num = Number(url.split("/").at(-1));
  return { ok: true, reason: "opened PR", number: Number.isFinite(num) ? num : undefined, url };
}

// SonarCloud automatic analysis sometimes misses the PR-opened event; one new
// push on the branch makes it scan. Done at most once per PR.
async function retriggerSonar(branch: string): Promise<void> {
  await run("git", ["commit", "--allow-empty", "-m", "Retrigger SonarCloud analysis"]);
  await run("git", ["push", "origin", branch]);
}

async function waitForSonarPrGate(
  prNumber: number,
  branch: string,
): Promise<{ ok: boolean; status: string; reason: string }> {
  const pr = String(prNumber);
  const started = Date.now();
  const deadline = started + config.sonarPollTimeoutMs;
  let lastReason = "SonarCloud PR analysis did not appear in time";
  let retriggered = false;

  while (Date.now() < deadline) {
    if (!retriggered && Date.now() - started > config.sonarRetriggerMs) {
      retriggered = true;
      await retriggerSonar(branch);
    }
    if (await pullRequestAnalysisExists(pr)) {
      const gate = await checkSonarPullRequestGate(pr);
      // NONE means analysis exists but gate not computed yet; keep polling.
      if (gate.status !== "NONE" && gate.status !== "UNKNOWN") {
        return { ok: gate.ok, status: gate.status, reason: gate.reason };
      }
      lastReason = gate.reason;
    }
    await sleep(config.sonarPollIntervalMs);
  }
  return { ok: false, status: "TIMEOUT", reason: lastReason };
}

async function mergePullRequest(prNumber: number): Promise<{ ok: boolean; reason: string; sha?: string }> {
  const flag =
    config.mergeMethod === "merge" ? "--merge" : config.mergeMethod === "rebase" ? "--rebase" : "--squash";
  const merged = await run("gh", ["pr", "merge", String(prNumber), flag, "--delete-branch"]);
  if (merged.code !== 0) {
    return { ok: false, reason: `gh pr merge failed: ${merged.stderr.slice(-500)}` };
  }
  // Record the resulting main commit.
  await run("git", ["fetch", "origin", config.baseBranch]);
  const sha = await run("git", ["rev-parse", `origin/${config.baseBranch}`]);
  return { ok: true, reason: "merged", sha: sha.stdout.trim() || undefined };
}

/**
 * Step 5 + 6: push the branch, open a PR, wait for SonarCloud's PR quality gate.
 * Green → squash-merge to main and delete the branch. Red → no merge; the item
 * fails with the gate reason (the PR is left open for inspection).
 */
export async function integrateBranch(item: WorkItem, branch: string): Promise<IntegrateResult> {
  if (config.dryRun) {
    return { ok: true, reason: "dry-run: integrate skipped", branch };
  }

  const pushed = await pushBranch(branch);
  if (!pushed.ok) return { ok: false, reason: pushed.reason, branch };

  const pr = await openPullRequest(item, branch);
  if (!pr.ok || pr.number === undefined) {
    return { ok: false, reason: pr.reason, branch, prUrl: pr.url };
  }

  const gate = await waitForSonarPrGate(pr.number, branch);
  if (!gate.ok) {
    return {
      ok: false,
      reason: `PR gate not green: ${gate.reason}`,
      branch,
      prNumber: pr.number,
      prUrl: pr.url,
      sonarStatus: gate.status,
    };
  }

  const merged = await mergePullRequest(pr.number);
  if (!merged.ok) {
    return {
      ok: false,
      reason: merged.reason,
      branch,
      prNumber: pr.number,
      prUrl: pr.url,
      sonarStatus: gate.status,
    };
  }

  return {
    ok: true,
    reason: `merged on green Sonar PR gate (${gate.status})`,
    branch,
    prNumber: pr.number,
    prUrl: pr.url,
    mergeCommit: merged.sha,
    sonarStatus: gate.status,
  };
}
