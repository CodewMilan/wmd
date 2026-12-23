import { listShifts } from "./store.ts";

const TOP = 5;

export function wordsIn(text: string): string[] {
  return text
    .toLowerCase()
    .split(/\P{L}+/u)
    .filter((word) => [...word].length >= 4);
}

export function runWords(_args: string[] = []): number {
  const counts = new Map<string, number>();
  for (const shift of listShifts()) {
    for (const note of shift.notes) {
      for (const word of wordsIn(note.text)) counts.set(word, (counts.get(word) ?? 0) + 1);
    }
  }
  const rows = [...counts.entries()]
    .sort((a, b) => (b[1] !== a[1] ? b[1] - a[1] : a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .slice(0, TOP);
  process.stdout.write(
    rows.length === 0 ? "no words yet\n" : rows.map(([word, count]) => `${word}  ${count}\n`).join(""),
  );
  return 0;
}
