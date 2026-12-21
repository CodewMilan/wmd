import { spawn } from "node:child_process";
import { config } from "../config.ts";
import { resolveExecutable, type KnownExecutable } from "../executables.ts";

function run(
  command: Extract<KnownExecutable, "npm" | "npx">,
  args: string[],
  cwd: string,
): Promise<{ code: number; output: string }> {
  return new Promise((resolve) => {
    const child = spawn(resolveExecutable(command), args, { cwd, env: process.env });
    let output = "";
    child.stdout.on("data", (chunk) => {
      output += String(chunk);
    });
    child.stderr.on("data", (chunk) => {
      output += String(chunk);
    });
    child.on("close", (code) => resolve({ code: code ?? 1, output }));
    child.on("error", (error) => resolve({ code: 1, output: error.message }));
  });
}

export async function runTargetTests(): Promise<{ ok: boolean; output: string }> {
  const result = await run("npm", ["test"], config.targetDir);
  return { ok: result.code === 0, output: result.output };
}

export async function runAcceptanceTests(files: string[]): Promise<{ ok: boolean; output: string }> {
  if (files.length === 0) return { ok: true, output: "no acceptance tests listed" };
  const result = await run("npx", ["vitest", "run", ...files], config.targetDir);
  return { ok: result.code === 0, output: result.output };
}
