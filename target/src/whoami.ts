import { loadConfig } from "./config.ts";

export function runWhoami(args: string[] = []): number {
  const config = loadConfig();
  const name = config.name?.trim() ?? "";
  const team = config.team?.trim() ?? "";
  if (args.includes("--json")) {
    process.stdout.write(`${JSON.stringify({ name: name || null, team: team || null })}\n`);
    return 0;
  }
  let line = "anonymous";
  if (name !== "") line = team !== "" ? `${name} (${team})` : name;
  process.stdout.write(`${line}\n`);
  return 0;
}
