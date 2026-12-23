import { loadConfig } from "./config.ts";

function printSetting(label: string, value: string): number {
  if (value === "") {
    process.stderr.write(`${label} is not set\n`);
    return 1;
  }
  process.stdout.write(`${value}\n`);
  return 0;
}

export function runWhoami(args: string[] = []): number {
  const config = loadConfig();
  const name = config.name?.trim() ?? "";
  const team = config.team?.trim() ?? "";
  if (args.includes("--team")) return printSetting("team", team);
  if (args.includes("--name")) return printSetting("name", name);
  if (args.includes("--json")) {
    process.stdout.write(`${JSON.stringify({ name: name || null, team: team || null })}\n`);
    return 0;
  }
  let line = "anonymous";
  if (name !== "") line = team !== "" ? `${name} (${team})` : name;
  process.stdout.write(`${line}\n`);
  return 0;
}
