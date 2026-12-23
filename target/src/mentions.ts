import { clock, plural } from "./format.ts";
import { selectShifts } from "./id-flag.ts";

const MENTION = /(?:^|\s)@([\p{L}\p{N}_-]+)/gu;

export function mentionsIn(text: string): Set<string> {
  return new Set([...text.matchAll(MENTION)].map((m) => m[1].toLowerCase()));
}

export function runMentions(args: string[] = []): number {
  const json = args.includes("--json");
  const selected = selectShifts(args);
  if ("code" in selected) return selected.code;
  const shiftAt = args.indexOf("--shift");
  const rest = shiftAt === -1 ? args : args.filter((_, i) => i !== shiftAt && i !== shiftAt + 1);
  const wanted = rest.find((arg) => arg !== "--json" && arg !== "--count")?.replace(/^@/, "").toLowerCase();
  const counts = new Map<string, number>();
  const lines: string[] = [];
  for (const shift of selected.shifts) {
    for (const note of shift.notes) {
      const names = mentionsIn(note.text);
      for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1);
      if (wanted !== undefined && names.has(wanted)) {
        lines.push(`${shift.id}  ${clock(note.at)}  ${note.text}\n`);
      }
    }
  }
  if (args.includes("--count")) {
    process.stdout.write(`${plural(counts.size, "name")}\n`);
    return 0;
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
