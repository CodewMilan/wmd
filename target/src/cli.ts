import { runArchive } from "./archive.ts";
import { runArchived } from "./archived.ts";
import { runAverage } from "./average.ts";
import { runBackup } from "./backup.ts";
import { runBackups } from "./backups.ts";
import { runBusiest } from "./busiest.ts";
import { runHeatmap } from "./heatmap.ts";
import { runHours } from "./hours.ts";
import { runChecklist } from "./checklist.ts";
import { runCompare } from "./compare.ts";
import { runConfig } from "./config.ts";
import { runCount } from "./count.ts";
import { runDaily } from "./daily.ts";
import { runDoctor } from "./doctor.ts";
import { runDedupe } from "./dedupe.ts";
import { runDump } from "./dump.ts";
import { runEcho } from "./echo.ts";
import { runEdit } from "./edit.ts";
import { runMove } from "./move.ts";
import { runEnd } from "./end.ts";
import { runExport } from "./export.ts";
import { runFirst } from "./first.ts";
import { runGaps } from "./gaps.ts";
import { greet } from "./greet.ts";
import { runHandoff } from "./handoff.ts";
import { runHandoffs } from "./handoffs.ts";
import { runHelp } from "./help.ts";
import { runIdle } from "./idle.ts";
import { runQuiet } from "./quiet.ts";
import { runImport } from "./import.ts";
import { runIncident } from "./incident.ts";
import { runIncidents } from "./incidents.ts";
import { runLinks } from "./links.ts";
import { runLast } from "./last.ts";
import { runLongest } from "./longest.ts";
import { runList } from "./list.ts";
import { runMentions } from "./mentions.ts";
import { runMerge } from "./merge.ts";
import { runMttr } from "./mttr.ts";
import { runNote } from "./note.ts";
import { runNow } from "./now.ts";
import { runOverlaps } from "./overlaps.ts";
import { runPin } from "./pin.ts";
import { runPins } from "./pins.ts";
import { runPing } from "./ping.ts";
import { runPrune } from "./prune.ts";
import { runRenameTag } from "./rename-tag.ts";
import { runReopen } from "./reopen.ts";
import { runReport } from "./report.ts";
import { runRestore } from "./restore.ts";
import { runRm } from "./rm.ts";
import { runSearch } from "./search.ts";
import { runStart } from "./start.ts";
import { runStats } from "./stats.ts";
import { runStatus } from "./status.ts";
import { runStreak } from "./streak.ts";
import { runSummary } from "./summary.ts";
import { runTag } from "./tag.ts";
import { runTags } from "./tags.ts";
import { runTail } from "./tail.ts";
import { runTimeline } from "./timeline.ts";
import { runToday } from "./today.ts";
import { runUndo } from "./undo.ts";
import { runUnpin } from "./unpin.ts";
import { runUntag } from "./untag.ts";
import { runUrgent } from "./urgent.ts";
import { runVersion } from "./version.ts";
import { runWeekly } from "./weekly.ts";
import { runWhoami } from "./whoami.ts";
import { runWords } from "./words.ts";

const args = process.argv.slice(2);

const commands: Record<string, (args: string[]) => number> = {
  start: runStart,
  note: runNote,
  now: runNow,
  status: runStatus,
  end: runEnd,
  handoff: runHandoff,
  handoffs: runHandoffs,
  reopen: runReopen,
  report: runReport,
  links: runLinks,
  mentions: runMentions,
  merge: runMerge,
  mttr: runMttr,
  list: runList,
  undo: runUndo,
  edit: runEdit,
  move: runMove,
  ping: runPing,
  echo: runEcho,
  pin: runPin,
  pins: runPins,
  unpin: runUnpin,
  urgent: runUrgent,
  rm: runRm,
  stats: runStats,
  average: runAverage,
  streak: runStreak,
  summary: runSummary,
  export: runExport,
  doctor: runDoctor,
  dedupe: runDedupe,
  dump: runDump,
  backup: runBackup,
  backups: runBackups,
  import: runImport,
  incident: runIncident,
  incidents: runIncidents,
  prune: runPrune,
  archive: runArchive,
  archived: runArchived,
  restore: runRestore,
  search: runSearch,
  tag: runTag,
  untag: runUntag,
  tags: runTags,
  "rename-tag": runRenameTag,
  timeline: runTimeline,
  tail: runTail,
  first: runFirst,
  last: runLast,
  longest: runLongest,
  today: runToday,
  gaps: runGaps,
  overlaps: runOverlaps,
  idle: runIdle,
  quiet: runQuiet,
  busiest: runBusiest,
  heatmap: runHeatmap,
  hours: runHours,
  checklist: runChecklist,
  compare: runCompare,
  config: runConfig,
  count: runCount,
  whoami: runWhoami,
  words: runWords,
  daily: runDaily,
  weekly: runWeekly,
  help: runHelp,
  "--help": runHelp,
  version: runVersion,
  "--version": runVersion,
};

const command =
  args[0] !== undefined && Object.hasOwn(commands, args[0]) ? commands[args[0]] : undefined;
if (command) {
  process.exit(command(args.slice(1)));
}

const json = args.includes("--json");
const name = args.find((arg) => !arg.startsWith("--")) ?? "night";

if (name.trim() === "") {
  process.stderr.write("name required\n");
  process.exit(2);
}

const shout = args.includes("--shout");
const greeting = shout ? greet(name).toUpperCase() : greet(name);

process.stdout.write(json ? `${JSON.stringify({ greeting })}\n` : `${greeting}\n`);
