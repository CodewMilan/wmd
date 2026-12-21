import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { config } from "../config.ts";
import { readJson, writeJsonAtomic } from "../fs/atomic.ts";
import type { QueueFile, Ticket, WorkItem } from "../types.ts";
import { loadProgress } from "./checkpoint.ts";

const queuePath = () => join(config.stateDir, "queue.json");

function parseList(raw: string): string[] {
  return raw
    .split("\n")
    .map((line) => line.replace(/^\s*-\s*/, "").replace(/#.*$/, "").trim())
    .filter(Boolean);
}

export function parseTicket(sourcePath: string, raw: string): Ticket {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    throw new Error(`Ticket ${sourcePath} is missing YAML frontmatter`);
  }
  const header = match[1];
  const body = match[2].trim();
  const fields: Record<string, string> = {};
  let currentList: string | null = null;
  const lists: Record<string, string[]> = {
    scope: [],
    acceptanceTests: [],
    doNotTouch: [],
  };

  for (const line of header.split("\n")) {
    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && currentList) {
      lists[currentList]?.push(listItem[1].replace(/#.*$/, "").trim());
      continue;
    }
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, value] = kv;
    if (value === "") {
      currentList = key;
      continue;
    }
    currentList = null;
    fields[key] = value;
  }

  if (!fields.id || !fields.title) {
    throw new Error(`Ticket ${sourcePath} needs id and title`);
  }

  return {
    id: fields.id,
    title: fields.title,
    priority: Number(fields.priority ?? "99"),
    maxFilesTouched: Number(fields.maxFilesTouched ?? String(config.maxFiles)),
    scope: lists.scope.length ? lists.scope : parseList(""),
    acceptanceTests: lists.acceptanceTests,
    doNotTouch: lists.doNotTouch,
    body,
    sourcePath,
  };
}

export async function loadTickets(): Promise<Ticket[]> {
  const names = (await readdir(config.ticketsDir)).filter((name) => name.endsWith(".md")).sort();
  const tickets: Ticket[] = [];
  for (const name of names) {
    const sourcePath = join(config.ticketsDir, name);
    tickets.push(parseTicket(sourcePath, await readFile(sourcePath, "utf8")));
  }
  return tickets.sort((a, b) => a.priority - b.priority || a.id.localeCompare(b.id));
}

export function ticketToWorkItem(ticket: Ticket): WorkItem {
  return {
    id: ticket.id,
    kind: "feature",
    title: ticket.title,
    spec: ticket.body,
    scope: ticket.scope,
    doNotTouch: ticket.doNotTouch,
    maxFilesTouched: ticket.maxFilesTouched,
    acceptanceTests: ticket.acceptanceTests,
  };
}

export async function loadQueue(): Promise<QueueFile> {
  return readJson<QueueFile>(queuePath(), { items: [] });
}

export async function saveQueue(queue: QueueFile): Promise<void> {
  await writeJsonAtomic(queuePath(), queue);
}

export async function seedQueueFromTickets(): Promise<QueueFile> {
  const existing = await loadQueue();
  if (existing.items.length > 0) return existing;
  const tickets = await loadTickets();
  const queue = { items: tickets.map(ticketToWorkItem) };
  await saveQueue(queue);
  return queue;
}

export async function nextPendingItem(): Promise<WorkItem | null> {
  const queue = await loadQueue();
  const progress = await loadProgress();
  for (const item of queue.items) {
    const status = progress.items[item.id] ?? "pending";
    if (status === "done" || status === "failed") continue;
    return item;
  }
  return null;
}
