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

export async function ensureBranch(branch: string): Promise<void> {
  if (config.dryRun) return;
  const root = config.rootDir;
  await git(["checkout", "main"], root);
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

  const tracked = await git(["diff", "--name-only", "main"], config.rootDir);
  const untracked = await git(["ls-files", "--others", "--exclude-standard", "--", "target"], config.rootDir);
  return [...tracked.stdout.split("\n"), ...untracked.stdout.split("\n")]
    .map((line) => line.trim())
    .filter(Boolean);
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
      "--timeout",
      "900",
      "--format",
      "result-json",
    ],
    config.rootDir,
  );

  const filesChanged = await listChangedFiles();
  if (result.code !== 0) {
    return {
      ok: false,
      branch,
      filesChanged,
      output: result.stdout || result.stderr,
      reason: `tirion exited ${result.code}`,
    };
  }

  return {
    ok: true,
    branch,
    filesChanged,
    output: result.stdout,
  };
}
