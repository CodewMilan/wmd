import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync } from "node:fs";
import { join } from "node:path";
import { plural } from "./format.ts";
import type { Shift } from "./store.ts";
import { homeDir } from "./store.ts";

function quarantineCorrupt(home: string): number {
  const dir = join(home, "shifts");
  const names = existsSync(dir) ? readdirSync(dir).filter((name) => name.endsWith(".json")) : [];
  let moved = 0;
  for (const name of names) {
    try {
      JSON.parse(readFileSync(join(dir, name), "utf8"));
    } catch {
      mkdirSync(join(home, "corrupt"), { recursive: true });
      renameSync(join(dir, name), join(home, "corrupt", name));
      moved += 1;
    }
  }
  return moved;
}

export function runDoctor(args: string[] = []): number {
  const home = homeDir();
  const quiet = args.includes("--quiet");
  const print = (text: string) => {
    if (!quiet) process.stdout.write(text);
  };
  if (args.includes("--fix")) {
    print(`quarantined ${plural(quarantineCorrupt(home), "file")}\n`);
    return 0;
  }
  const dir = join(home, "shifts");
  let shifts = 0;
  let open = 0;
  let corrupt = 0;
  const names = existsSync(dir) ? readdirSync(dir).filter((name) => name.endsWith(".json")) : [];
  for (const name of names) {
    try {
      const shift = JSON.parse(readFileSync(join(dir, name), "utf8")) as Shift;
      shifts += 1;
      if (shift.endedAt === null) open += 1;
    } catch {
      corrupt += 1;
    }
  }
  const healthy = corrupt === 0 && open <= 1;
  if (args.includes("--json")) {
    print(`${JSON.stringify({ home, shifts, open, corrupt, ok: healthy })}\n`);
    return healthy ? 0 : 1;
  }
  print(
    `home: ${home}\nshifts: ${shifts}\nopen: ${open}\ncorrupt: ${corrupt}\n${healthy ? "ok" : "problems found"}\n`,
  );
  return healthy ? 0 : 1;
}
