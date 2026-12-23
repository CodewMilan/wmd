import { clock, formatDuration } from "./format.ts";
import { listShifts } from "./store.ts";

export function runTimeline(args: string[] = []): number {
  const json = args.includes("--json");
  const shifts = listShifts();
  const latest = shifts[shifts.length - 1];
  if (latest === undefined) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  if (latest.notes.length === 0) {
    process.stdout.write(json ? "[]\n" : "no notes\n");
    return 0;
  }
  let previous = new Date(latest.startedAt).getTime();
  const entries = latest.notes.map((note) => {
    const at = new Date(note.at).getTime();
    const gap = at - previous;
    previous = at;
    return { at: note.at, gap, text: note.text };
  });
  if (json) {
    const out = entries.map((e) => ({
      at: e.at,
      gapMinutes: Math.floor(Math.max(0, e.gap) / 60_000),
      text: e.text,
    }));
    process.stdout.write(`${JSON.stringify(out)}\n`);
    return 0;
  }
  const lines = entries.map((e) => `${clock(e.at)}  +${formatDuration(e.gap)}  ${e.text}`);
  process.stdout.write(`${lines.join("\n")}\n`);
  return 0;
}
