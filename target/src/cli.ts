import { greet } from "./greet.ts";

const name = process.argv[2] ?? "night";
process.stdout.write(`${greet(name)}\n`);
