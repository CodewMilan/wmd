import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("../src/cli.ts", import.meta.url));

export interface CliResult {
  code: number | null;
  out: string;
  err: string;
}

export function freshHome(): string {
  return mkdtempSync(join(tmpdir(), "nightkit-"));
}

export function at(time: string): string {
  return `2026-12-23T${time}:00.000Z`;
}

export function nk(home: string, now: string, ...args: string[]): CliResult {
  const result = spawnSync(process.execPath, [cli, ...args], {
    encoding: "utf8",
    env: { ...process.env, NIGHTKIT_HOME: home, NIGHTKIT_NOW: now },
  });
  return { code: result.status, out: result.stdout, err: result.stderr };
}

const when = (time: string): string => (time.includes("T") ? time : at(time));

/** Replays `[time, ...args]` steps against one home. Times are `HH:MM` on the test day or full ISO strings. */
export function seed(steps: string[][], home: string = freshHome()): string {
  for (const [time, ...args] of steps) nk(home, when(time), ...args);
  return home;
}

/**
 * Replays a scenario written one step per line as `time command args...`.
 * Double quotes keep an argument with spaces together, so `17:10 note "db down"` passes one note argument.
 */
export function script(text: string, home: string = freshHome()): string {
  const steps = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => [...line.matchAll(/"([^"]*)"|(\S+)/g)].map((match) => match[1] ?? match[2]));
  return seed(steps, home);
}

/** Writes a shift file directly, for states the CLI cannot produce on its own (such as overlapping shifts). */
export function rawShift(home: string, shift: { id: string; startedAt: string; endedAt: string | null }): void {
  writeRawShiftFile(home, `${shift.id}.json`, `${JSON.stringify({ ...shift, notes: [] }, null, 2)}\n`);
}

/** Runs one command and returns `[exit code, stdout, stderr]` for a single assertion. */
export function run(home: string, time: string, ...args: string[]): [number | null, string, string] {
  const result = nk(home, when(time), ...args);
  return [result.code, result.out, result.err];
}

export function shiftFile(home: string, id: string): string {
  return join(home, "shifts", `${id}.json`);
}

export function readShiftFile(home: string, id: string): unknown {
  const path = shiftFile(home, id);
  return existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : null;
}

export function writeRawShiftFile(home: string, name: string, contents: string): void {
  mkdirSync(join(home, "shifts"), { recursive: true });
  writeFileSync(join(home, "shifts", name), contents, "utf8");
}
