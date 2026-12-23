import { greet } from "./greet.ts";

const args = process.argv.slice(2);
const json = args.includes("--json");
const name = args.find((arg) => !arg.startsWith("--")) ?? "night";

if (name.trim() === "") {
  process.stderr.write("name required\n");
  process.exit(2);
}

const shout = args.includes("--shout");
const greeting = shout ? greet(name).toUpperCase() : greet(name);

process.stdout.write(json ? `${JSON.stringify({ greeting })}\n` : `${greeting}\n`);
