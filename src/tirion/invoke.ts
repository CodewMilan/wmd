import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { config } from "../config.ts";
import { resolveExecutable, type KnownExecutable } from "../executables.ts";
import type { BuildResult, WorkItem } from "../types.ts";

function runCommand(
  command: Extract<KnownExecutable, "git" | "tirion">,
  args: string[],
  cwd: string,
): Promise<{ code: number; stdout: string; stderr: string }> {
  return new Promise((resolve) => {
    const child = spawn(resolveExecutable(command), args, { cwd, env: process.env });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
    });
    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
    });
    child.on("close", (code) => {
      resolve({ code: code ?? 1, stdout, stderr });
    });
    child.on("error", (error) => {
      resolve({ code: 1, stdout, stderr: error.message });
    });
  });
}

async function git(args: string[], cwd: string) {
  return runCommand("git", args, cwd);
}

/**
 * Drop leftovers from a failed attempt inside the target app, then point local
 * main at origin/main, so every ticket branches from what is actually merged.
 */
export async function syncMain(): Promise<void> {
  const root = config.rootDir;
  await git(["checkout", "HEAD", "--", "target"], root);
  await git(["clean", "-fd", "--", "target/src", "target/test"], root);
  await git(["fetch", "origin", config.baseBranch], root);
  await git(["checkout", "-B", config.baseBranch, `origin/${config.baseBranch}`], root);
}

export async function ensureBranch(branch: string): Promise<void> {
  if (config.dryRun) return;
  const root = config.rootDir;
  await syncMain();
  const existing = await git(["rev-parse", "--verify", branch], root);
  if (existing.code === 0) {
    await git(["checkout", branch], root);
    return;
  }
  await git(["checkout", "-b", branch], root);
}

export async function listChangedFiles(): Promise<string[]> {
  if (config.dryRun) {
    const markerDir = join(config.targetDir, ".moonlighter");
    try {
      const { readdir } = await import("node:fs/promises");
      const names = await readdir(markerDir);
      return names.filter((name) => name.endsWith(".md")).map((name) => `target/.moonlighter/${name}`);
    } catch {
      return [];
    }
  }

  // After the builder commits, the branch's work is the committed diff vs main.
  const committed = await git(["diff", "--name-only", "main...HEAD"], config.rootDir);
  const names = committed.stdout
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  if (names.length > 0) return names;

  // Fallback (nothing committed yet): working-tree changes, tracked + untracked.
  const tracked = await git(["diff", "--name-only", "HEAD"], config.rootDir);
  const untracked = await git(["ls-files", "--others", "--exclude-standard"], config.rootDir);
  return [...tracked.stdout.split("\n"), ...untracked.stdout.split("\n")]
    .map((line) => line.trim())
    .filter(Boolean);
}

// Paths the builder must never commit regardless of ticket scope: run logs,
// disk checkpoints, local env, and editor/OS noise. Orchestrator source is also
// off-limits to a feature build (tickets forbid src/** via doNotTouch).
const NEVER_COMMIT = [
  /^runs\//,
  /^state\//,
  /(^|\/)\.env$/,
  /(^|\/)\.DS_Store$/,
  /^\.tickets-hold\//,
];

function globToPrefixes(scope: string[]): string[] {
  // Turn "target/src/cli.ts" and "target/**" into pathspec prefixes git add
  // can take. A trailing /** or /* becomes the directory; a concrete file stays.
  return scope.map((p) => p.replace(/\/\*\*?$/, "").replace(/\*+$/, ""));
}

/**
 * Stage and commit only the builder's in-scope working-tree changes on the
 * current branch, so the commit the Reviewer, Sonar and the PR see contains the
 * ticket's files and nothing else. Returns the number of files committed.
 */
export async function commitBuilderChanges(item: WorkItem, branch: string): Promise<number> {
  const root = config.rootDir;

  // Candidate changed paths (tracked modifications + untracked), minus the
  // never-commit set.
  const changed = await git(["status", "--porcelain"], root);
  const candidates = changed.stdout
    .split("\n")
    .map((line) => line.slice(3).trim())
    .filter(Boolean)
    .filter((path) => !NEVER_COMMIT.some((re) => re.test(path)));

  // Keep only paths inside the ticket's scope (when the ticket declares one).
  const prefixes = globToPrefixes(item.scope);
  const inScope =
    prefixes.length === 0
      ? candidates
      : candidates.filter((path) => prefixes.some((prefix) => path === prefix || path.startsWith(prefix)));

  if (inScope.length === 0) return 0;

  await git(["add", "--", ...inScope], root);
  const staged = await git(["diff", "--cached", "--name-only"], root);
  const files = staged.stdout.split("\n").map((l) => l.trim()).filter(Boolean);
  if (files.length === 0) return 0;

  await git(
    ["commit", "-m", `${item.id}: ${item.title}\n\nBuilt by Tirion on ${branch}.`],
    root,
  );
  return files.length;
}

async function dryRunBuild(item: WorkItem, branch: string): Promise<BuildResult> {
  const markerDir = join(config.targetDir, ".moonlighter");
  await mkdir(markerDir, { recursive: true });
  const marker = join(markerDir, `${item.id}.md`);
  await writeFile(
    marker,
    `# ${item.id}: ${item.title}\n\nDry-run marker. A live run would hand this spec to Tirion.\n`,
    "utf8",
  );
  return {
    ok: true,
    branch,
    filesChanged: [`target/.moonlighter/${item.id}.md`],
    output: "dry-run build wrote a marker file",
  };
}

export async function buildWithTirion(item: WorkItem, branch: string): Promise<BuildResult> {
  await ensureBranch(branch);

  if (config.dryRun) {
    return dryRunBuild(item, branch);
  }

  const prompt = [
    `You are implementing work item ${item.id}: ${item.title}.`,
    "Work only inside the target app unless the spec says otherwise.",
    `Allowed paths: ${item.scope.join(", ") || "target/"}`,
    item.doNotTouch.length ? `Do not touch: ${item.doNotTouch.join(", ")}` : "",
    `Touch at most ${item.maxFilesTouched} files.`,
    "Do not ask questions. If the spec is incomplete, stop and say underspecified.",
    "Make the acceptance tests pass. Do not weaken tests.",
    "Read target/CONVENTIONS.md first and follow it.",
    item.acceptanceTests.length
      ? `Acceptance tests (read-only): ${item.acceptanceTests.map((file) => `target/${file}`).join(", ")}. Run them from target/ with: npx vitest run --config vitest.acceptance.config.ts ${item.acceptanceTests.join(" ")}`
      : "",
    "Do not commit, push, or switch branches; the crew does that.",
    "",
    item.spec,
  ]
    .filter(Boolean)
    .join("\n");

  const result = await runCommand(
    "tirion",
    [
      "--cd",
      config.rootDir,
      "--prompt",
      prompt,
      "--mode",
      "build",
      // Never block an unattended run on an approval or a network consent prompt.
      "--prompt-permission-mode",
      "auto-approve-ask",
      "--allow-network",
      "--timeout",
      "900",
      "--format",
      "result-json",
    ],
    config.rootDir,
  );

  if (result.code !== 0) {
    const filesChanged = await listChangedFiles();
    return {
      ok: false,
      branch,
      filesChanged,
      output: result.stdout || result.stderr,
      reason: `tirion exited ${result.code}`,
    };
  }

  // Step 4: commit Tirion's work on the branch so the Reviewer, Sonar, and the
  // PR all operate on a real commit rather than loose working-tree changes.
  const committedCount = await commitBuilderChanges(item, branch);
  const filesChanged = await listChangedFiles();
  if (committedCount === 0) {
    return {
      ok: false,
      branch,
      filesChanged,
      output: result.stdout,
      reason: "tirion made no file changes to commit",
    };
  }

  return {
    ok: true,
    branch,
    filesChanged,
    output: result.stdout,
  };
}
