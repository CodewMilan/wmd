import { loadConfig } from "./config.ts";

export function runWhoami(_args: string[] = []): number {
  const config = loadConfig();
  const name = config.name?.trim() ?? "";
  const team = config.team?.trim() ?? "";
  let line = "anonymous";
  if (name !== "") line = team !== "" ? `${name} (${team})` : name;
  process.stdout.write(`${line}\n`);
  return 0;
}
