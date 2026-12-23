import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

const COMMANDS = [
  "start",
  "note",
  "status",
  "end",
  "report",
  "list",
  "undo",
  "stats",
  "export",
  "prune",
  "version",
  "edit",
  "rm",
  "search",
  "tags",
  "config",
  "whoami",
  "dump",
  "import",
  "daily",
  "timeline",
  "gaps",
  "pin",
  "unpin",
  "pins",
  "archive",
  "restore",
  "archived",
  "rename-tag",
  "reopen",
  "doctor",
  "streak",
];

describe("FEAT-055 help covers every command", () => {
  it("lists every command on its own usage line", () => {
    const out = nk(freshHome(), at("17:00"), "help").out;
    expect(out.startsWith("usage: nightkit <command> [options]\n")).toBe(true);
    const lines = out.split("\n");
    for (const command of COMMANDS) {
      expect(lines.some((line) => line.trimStart().startsWith(`nightkit ${command}`))).toBe(true);
    }
  });

  it("prints the same text for --help", () => {
    const home = freshHome();
    expect(nk(home, at("17:00"), "--help").out).toBe(nk(home, at("17:00"), "help").out);
  });
});
