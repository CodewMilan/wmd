const LINES = [
  "usage: nightkit <command> [options]",
  "nightkit start       begin a new shift",
  "nightkit note        add a note to the open shift",
  "nightkit status      show the open shift",
  "nightkit end         end the open shift (--dry-run to preview)",
  "nightkit reopen      reopen the last ended shift",
  "nightkit report      print a shift report",
  "nightkit list        list all shifts",
  "nightkit undo        undo the last change",
  "nightkit edit        edit a note in the open shift (--append to add text)",
  "nightkit rm          delete a note from the open shift",
  "nightkit pin         pin a note",
  "nightkit unpin       unpin a note",
  "nightkit pins        list pinned notes",
  "nightkit stats       show totals across shifts",
  "nightkit streak      show the current streak of shifts (--best: longest, --json: both)",
  "nightkit daily       roll shifts up by day",
  "nightkit weekly      roll shifts up by ISO week",
  "nightkit timeline    show notes in time order",
  "nightkit tail        show the latest shift's last notes (--all for every note)",
  "nightkit gaps        show gaps between shifts",
  "nightkit search      search notes",
  "nightkit tag         add a tag to a note",
  "nightkit untag       remove a tag from a note",
  "nightkit tags        list tags with counts",
  "nightkit mentions    list @mentions in notes",
  "nightkit words       list the most used words in notes",
  "nightkit rename-tag  rename a tag across notes",
  "nightkit archive     archive a shift",
  "nightkit archived    list archived shifts",
  "nightkit restore     restore an archived shift",
  "nightkit prune       delete old shifts",
  "nightkit move        move a note to another shift",
  "nightkit dedupe      remove repeated notes",
  "nightkit heatmap     show note activity by hour",
  "nightkit hours       count notes per UTC hour",
  "nightkit overlaps    list shifts that overlap in time",
  "nightkit export      export shifts",
  "nightkit dump        dump all data as JSON",
  "nightkit backup      write a backup of all shifts",
  "nightkit backups     list backup files",
  "nightkit import      import shifts",
  "nightkit doctor      check the data for problems",
  "nightkit config      show or change settings",
  "nightkit whoami      show the current owner",
  "nightkit version     print the version",
  "nightkit handoff     hand the open shift over",
  "nightkit handoffs    list handoffs (--last for the newest)",
  "nightkit incident    record an incident on the open shift",
  "nightkit incidents   list incidents",
  "nightkit average     show the average shift length",
  "nightkit busiest     show the busiest shift (--top N for the N busiest hours)",
  "nightkit idle        show idle time between shifts",
  "nightkit quiet       list quiet stretches in the latest shift (--min N)",
  "nightkit now         show the current time and open shift",
  "nightkit checklist   manage the open shift's checklist",
  "nightkit links       list links in notes",
  "nightkit today       show today's shifts",
  "nightkit compare     compare two shifts",
  "nightkit merge       merge one shift into another",
  "nightkit mttr        show mean time to resolve incidents",
  "nightkit urgent      list urgent notes",
  "nightkit summary     summarize shifts",
  "nightkit count       count notes in the open shift (--all for every shift)",
  "nightkit first       show the first note of the latest shift",
  "nightkit last        show the last note of the latest shift",
  "nightkit longest     show the longest note across shifts",
  "nightkit help        show this usage",
];

export function runHelp(args: string[] = []): number {
  const target = args[0];
  if (target === undefined) {
    process.stdout.write(`${LINES.join("\n")}\n`);
    return 0;
  }
  const matches = LINES.filter((line) => line.split(/\s+/)[0] === "nightkit" && line.split(/\s+/)[1] === target);
  if (matches.length === 0) {
    process.stderr.write(`unknown command: ${target}\n`);
    return 2;
  }
  process.stdout.write(`${matches.join("\n")}\n`);
  return 0;
}
