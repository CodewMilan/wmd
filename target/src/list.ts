import { plural } from "./format.ts";
import { listShifts } from "./store.ts";

export function runList(_args: string[] = []): number {
  const shifts = listShifts();
  if (shifts.length === 0) {
    process.stdout.write("no shifts yet\n");
    return 0;
  }
  const lines = shifts.map(
    (s) => `${s.id}  ${plural(s.notes.length, "note")}  ${s.endedAt === null ? "open" : "ended"}\n`,
  );
  process.stdout.write(lines.join(""));
  return 0;
}
