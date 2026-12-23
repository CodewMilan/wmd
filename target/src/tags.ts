import { listShifts } from "./store.ts";

export function runTags(_args: string[] = []): number {
  const counts = new Map<string, number>();
  for (const shift of listShifts()) {
    for (const note of shift.notes) {
      for (const tag of note.tags ?? []) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  if (counts.size === 0) {
    process.stdout.write("no tags yet\n");
    return 0;
  }
  const rows = [...counts.entries()].sort((a, b) =>
    b[1] !== a[1] ? b[1] - a[1] : a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0,
  );
  process.stdout.write(rows.map(([tag, count]) => `${tag}  ${count}\n`).join(""));
  return 0;
}
