import { clock } from "./format.ts";
import { readFlagValue } from "./flag-value.ts";
import { readIdFlag } from "./id-flag.ts";
import { readLimitFlag } from "./limit-flag.ts";
import { readSinceFlag } from "./since-flag.ts";
import { listShifts } from "./store.ts";
import { readTagFlag } from "./tag-flag.ts";

export function runSearch(args: string[] = []): number {
  const json = args.includes("--json");
  const count = args.includes("--count");
  const first = args.includes("--first");
  const withLimit = args.filter((arg) => arg !== "--json" && arg !== "--count" && arg !== "--first");
  const limit = readLimitFlag(withLimit);
  if (limit === null) return 2;
  const limitAt = withLimit.indexOf("--limit");
  const limited = limitAt === -1 ? withLimit : withLimit.filter((_, i) => i !== limitAt && i !== limitAt + 1);
  const parsedShift = readIdFlag(limited, "--shift");
  if (parsedShift === null) return 2;
  const shiftAt = limited.indexOf("--shift");
  const plain = shiftAt === -1 ? limited : limited.filter((_, i) => i !== shiftAt && i !== shiftAt + 1);
  const parsedSince = readSinceFlag(plain);
  if (parsedSince === null) return 2;
  const since = parsedSince.since;
  const sinceAt = plain.indexOf("--since");
  const unfiltered = sinceAt === -1 ? plain : plain.filter((_, i) => i !== sinceAt && i !== sinceAt + 1);
  const pattern = readFlagValue(unfiltered, "--regex", "regex");
  if (pattern === null) return 2;
  let regex: RegExp | undefined;
  if (pattern !== undefined) {
    try {
      regex = new RegExp(pattern, "i");
    } catch {
      process.stderr.write("invalid regex\n");
      return 2;
    }
  }
  const regexAt = unfiltered.indexOf("--regex");
  const parsed = readTagFlag(
    regexAt === -1 ? unfiltered : unfiltered.filter((_, i) => i !== regexAt && i !== regexAt + 1),
  );
  if (parsed === null) return 2;
  const query = parsed.rest.join(" ");
  if (regex === undefined && query.trim() === "" && parsed.tag === undefined) {
    process.stderr.write("search query required\n");
    return 2;
  }
  const needle = query.toLowerCase();
  let matches: { shift: string; at: string; text: string; tags: string[] }[] = [];
  const shifts = listShifts();
  const wantedId = parsedShift.id;
  if (wantedId !== undefined && !shifts.some((s) => s.id === wantedId)) {
    process.stderr.write(`unknown shift: ${wantedId}\n`);
    return 1;
  }
  for (const shift of shifts.filter((s) => wantedId === undefined || s.id === wantedId)) {
    for (const note of shift.notes) {
      const hit = regex === undefined ? note.text.toLowerCase().includes(needle) : regex.test(note.text);
      if (since !== undefined && Date.parse(note.at) < since) continue;
      if (hit && (parsed.tag === undefined || note.tags.includes(parsed.tag))) {
        matches.push({ shift: shift.id, at: note.at, text: note.text, tags: note.tags });
      }
    }
  }
  if (limit !== undefined) matches = matches.slice(0, limit);
  if (first) matches = matches.slice(0, 1);
  if (count) {
    process.stdout.write(`matches: ${matches.length}\n`);
    return 0;
  }
  if (json) {
    process.stdout.write(`${JSON.stringify(matches)}\n`);
    return 0;
  }
  const lines = matches.map((m) => `${m.shift}  ${clock(m.at)}  ${m.text}\n`);
  process.stdout.write(lines.length === 0 ? "no matches\n" : lines.join(""));
  return 0;
}
