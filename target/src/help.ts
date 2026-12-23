const LINES = [
  "usage: nightkit <command> [options]",
  "nightkit start    begin a new shift",
  "nightkit note     add a note to the open shift",
  "nightkit status   show the open shift",
  "nightkit end      end the open shift",
  "nightkit report   print a shift report",
  "nightkit list     list all shifts",
  "nightkit undo     undo the last change",
  "nightkit stats    show totals across shifts",
  "nightkit export   export shifts",
  "nightkit tags     count tag usage across shifts",
  "nightkit help     show this usage",
];

export function runHelp(_args: string[] = []): number {
  process.stdout.write(`${LINES.join("\n")}\n`);
  return 0;
}
