import { clock, formatDuration } from "./format.ts";
import { listShifts } from "./store.ts";

export function runTimeline(_args: string[] = []): number {
  const shifts = listShifts();
  const latest = shifts[shifts.length - 1];
  if (latest === undefined) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  if (latest.notes.length === 0) {
    process.stdout.write("no notes\n");
    return 0;
  }
  let previous = new Date(latest.startedAt).getTime();
  const lines = latest.notes.map((note) => {
    const at = new Date(note.at).getTime();
    const line = `${clock(note.at)}  +${formatDuration(at - previous)}  ${note.text}`;
    previous = at;
    return line;
  });
  process.stdout.write(`${lines.join("\n")}\n`);
  return 0;
}
