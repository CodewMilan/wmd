import { loadConfig } from "./config.ts";

export function runWhoami(args: string[] = []): number {
  const config = loadConfig();
  const name = config.name?.trim() ?? "";
  const team = config.team?.trim() ?? "";
  if (args.includes("--team")) {
    if (team === "") {
      process.stderr.write("team is not set\n");
      return 1;
    }
    process.stdout.write(`${team}\n`);
    return 0;
  }
  if (args.includes("--json")) {
    process.stdout.write(`${JSON.stringify({ name: name || null, team: team || null })}\n`);
    return 0;
  }
  let line = "anonymous";
  if (name !== "") line = team !== "" ? `${name} (${team})` : name;
  process.stdout.write(`${line}\n`);
  return 0;
}
