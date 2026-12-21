export type Phase =
  | "idle"
  | "picked"
  | "built"
  | "verifying"
  | "reviewing"
  | "integrating"
  | "done"
  | "failed";

export type ItemStatus = "pending" | "picked" | "built" | "done" | "failed";

export type WorkKind = "feature" | "cleanup";

export interface Ticket {
  id: string;
  title: string;
  priority: number;
  maxFilesTouched: number;
  scope: string[];
  acceptanceTests: string[];
  doNotTouch: string[];
  body: string;
  sourcePath: string;
}

export interface WorkItem {
  id: string;
  kind: WorkKind;
  title: string;
  spec: string;
  scope: string[];
  doNotTouch: string[];
  maxFilesTouched: number;
  acceptanceTests: string[];
}

export interface Cursor {
  runId: string;
  itemId: string | null;
  phase: Phase;
  branch: string | null;
  attempt: number;
  filesChanged: string[];
  updatedAt: string;
}

export interface ProgressFile {
  items: Record<string, ItemStatus>;
}

export interface AttemptsFile {
  items: Record<string, number>;
}

export interface QueueFile {
  items: WorkItem[];
}

export interface LogEvent {
  ts: string;
  runId: string;
  itemId: string | null;
  phase: string;
  attempt: number;
  agent: string;
  message: string;
  extra?: Record<string, unknown>;
}

export interface GateResult {
  ok: boolean;
  testsOk: boolean;
  acceptanceOk: boolean;
  sonarOk: boolean;
  reason: string;
}

export interface ReviewResult {
  ok: boolean;
  reason: string;
  filesTouched: string[];
}

export interface BuildResult {
  ok: boolean;
  branch: string;
  filesChanged: string[];
  output: string;
  reason?: string;
}

export interface IntegrateResult {
  ok: boolean;
  reason: string;
  branch: string;
  prNumber?: number;
  prUrl?: string;
  mergeCommit?: string;
  sonarStatus?: string;
}
