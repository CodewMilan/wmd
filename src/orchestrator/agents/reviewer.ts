import { spawn } from "node:child_process";
import { config } from "../../config.ts";
import { resolveExecutable } from "../../executables.ts";
import type { ReviewResult, WorkItem } from "../../types.ts";

function gitDiff(): Promise<string> {
  return new Promise((resolve) => {
    // Diff the branch's committed work against the merge-base with main, so the
    // Reviewer measures exactly what the builder committed (Step 4).
    const child = spawn(resolveExecutable("git"), ["diff", "--numstat", "main...HEAD"], {
      cwd: config.rootDir,
    });
    let stdout = "";
    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
    });
    child.on("close", () => resolve(stdout));
    child.on("error", () => resolve(""));
  });
}

function matchesScope(file: string, patterns: string[]): boolean {
  if (patterns.length === 0) return true;
  return patterns.some((pattern) => {
    const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
    return new RegExp(`^${escaped}$`).test(file) || file.startsWith(pattern.replace(/\*.*$/, ""));
  });
}

export async function reviewer(item: WorkItem, filesChanged: string[]): Promise<ReviewResult> {
  const files = filesChanged.filter((file) => !file.startsWith("state/") && !file.startsWith("runs/"));
  if (files.length === 0 && !config.dryRun) {
    return { ok: false, reason: "builder produced no file changes", filesTouched: files };
  }
  if (files.length > item.maxFilesTouched) {
    return {
      ok: false,
      reason: `diff touches ${files.length} files; cap is ${item.maxFilesTouched}`,
      filesTouched: files,
    };
  }

  for (const file of files) {
    if (item.doNotTouch.some((pattern) => matchesScope(file, [pattern]))) {
      return { ok: false, reason: `diff touches forbidden path ${file}`, filesTouched: files };
    }
    if (item.scope.length && !matchesScope(file, item.scope) && !file.startsWith("target/.moonlighter/")) {
      return { ok: false, reason: `diff touches out-of-scope path ${file}`, filesTouched: files };
    }
  }

  const numstat = await gitDiff();
  let added = 0;
  let deleted = 0;
  for (const line of numstat.split("\n")) {
    const [a, d] = line.split("\t");
    added += Number(a) || 0;
    deleted += Number(d) || 0;
  }
  if (deleted > 0 && added === 0) {
    return { ok: false, reason: "diff only deletes code", filesTouched: files };
  }

  return { ok: true, reason: "review passed", filesTouched: files };
}
