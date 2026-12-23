import { clock } from "./format.ts";
import { listShifts } from "./store.ts";

const MENTION = /(?:^|\s)@([\p{L}\p{N}_-]+)/gu;

export function mentionsIn(text: string): Set<string> {
  return new Set([...text.matchAll(MENTION)].map((m) => m[1].toLowerCase()));
}

export function runMentions(args: string[] = []): number {
  const json = args.includes("--json");
  const wanted = args.find((arg) => arg !== "--json")?.replace(/^@/, "").toLowerCase();
  const counts = new Map<string, number>();
  const lines: string[] = [];
  for (const shift of listShifts()) {
    for (const note of shift.notes) {
      const names = mentionsIn(note.text);
      for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1);
      if (wanted !== undefined && names.has(wanted)) {
        lines.push(`${shift.id}  ${clock(note.at)}  ${note.text}\n`);
      }
    }
  }
  if (wanted === undefined) {
    const rows = [...counts.entries()].sort((a, b) =>
      b[1] !== a[1] ? b[1] - a[1] : a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0,
    );
    if (json) {
      process.stdout.write(`${JSON.stringify(rows.map(([name, count]) => ({ name, count })))}\n`);
      return 0;
    }
    lines.push(...rows.map(([name, count]) => `@${name}  ${count}\n`));
  }
  process.stdout.write(lines.length === 0 ? "no mentions\n" : lines.join(""));
  return 0;
}
