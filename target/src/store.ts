import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export interface Note {
  at: string;
  text: string;
  tags: string[];
  link?: string;
  sev?: number;
  pinned?: boolean;
}

export interface Incident {
  title: string;
  openedAt: string;
  closedAt: string | null;
  ackedAt?: string;
}

export interface ChecklistItem {
  text: string;
  done: boolean;
}

export interface Shift {
  id: string;
  startedAt: string;
  endedAt: string | null;
  notes: Note[];
  owner?: string;
  handoffTo?: string;
  incidents?: Incident[];
  checklist?: ChecklistItem[];
}

export function homeDir(): string {
  return process.env.NIGHTKIT_HOME || join(homedir(), ".nightkit");
}

export function nowIso(): string {
  return process.env.NIGHTKIT_NOW || new Date().toISOString();
}

function shiftsDir(): string {
  return join(homeDir(), "shifts");
}

export function saveShift(shift: Shift): void {
  const dir = shiftsDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, `${shift.id}.json`), `${JSON.stringify(shift, null, 2)}\n`);
}

export function deleteShift(id: string): void {
  rmSync(join(shiftsDir(), `${id}.json`), { force: true });
}

export function archiveShift(id: string): void {
  const dir = join(homeDir(), "archive");
  mkdirSync(dir, { recursive: true });
  renameSync(join(shiftsDir(), `${id}.json`), join(dir, `${id}.json`));
}

export function isArchived(id: string): boolean {
  return existsSync(join(homeDir(), "archive", `${id}.json`));
}

export function shiftExists(id: string): boolean {
  return existsSync(join(shiftsDir(), `${id}.json`));
}

export function restoreShift(id: string): void {
  mkdirSync(shiftsDir(), { recursive: true });
  renameSync(join(homeDir(), "archive", `${id}.json`), join(shiftsDir(), `${id}.json`));
}

export function loadShift(id: string): Shift | null {
  const path = join(shiftsDir(), `${id}.json`);
  if (!existsSync(path)) return null;
  return JSON.parse(readFileSync(path, "utf8")) as Shift;
}

export function listShifts(): Shift[] {
  return readShifts(shiftsDir());
}

export function listArchived(): Shift[] {
  return readShifts(join(homeDir(), "archive"));
}

function readShifts(dir: string): Shift[] {
  if (!existsSync(dir)) return [];
  const shifts: Shift[] = [];
  for (const name of readdirSync(dir)) {
    if (!name.endsWith(".json")) continue;
    try {
      shifts.push(JSON.parse(readFileSync(join(dir, name), "utf8")) as Shift);
    } catch {
      process.stderr.write(`skipped corrupt shift file: ${name}\n`);
    }
  }
  return shifts.sort((a, b) => (a.startedAt < b.startedAt ? -1 : a.startedAt > b.startedAt ? 1 : 0));
}

export function openShift(): Shift | null {
  return listShifts().find((s) => s.endedAt === null) ?? null;
}
