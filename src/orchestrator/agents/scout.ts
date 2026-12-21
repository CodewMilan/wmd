import type { WorkItem } from "../../types.ts";
import { nextPendingItem } from "../queue.ts";

export async function scout(): Promise<WorkItem | null> {
  return nextPendingItem();
}
