import { clock, plural } from "./format.ts";
import { listShifts } from "./store.ts";

export function runLinks(args: string[] = []): number {
  const links = listShifts().flatMap((shift) =>
    shift.notes
      .filter((n) => n.link !== undefined)
      .map((n) => ({ shift: shift.id, at: n.at, url: n.link, text: n.text })),
  );
  if (args.includes("--count")) {
    process.stdout.write(`${plural(links.length, "link")}\n`);
    return 0;
  }
  if (args.includes("--json")) {
    process.stdout.write(`${JSON.stringify(links)}\n`);
    return 0;
  }
  const shown = args.includes("--first") ? links.slice(0, 1) : links;
  const lines = shown.map((l) => `${l.shift}  ${clock(l.at)}  ${l.url}  ${l.text}\n`);
  process.stdout.write(lines.length === 0 ? "no links\n" : lines.join(""));
  return 0;
}
