export function runEcho(args: string[]): number {
  if (args.length === 0) {
    process.stderr.write("echo text required\n");
    return 2;
  }
  process.stdout.write(`${args.join(" ")}\n`);
  return 0;
}
