import { branchName } from "../checkpoint.ts";
import { buildWithTirion } from "../../tirion/invoke.ts";
import type { BuildResult, WorkItem } from "../../types.ts";

export async function builder(item: WorkItem, attempt: number): Promise<BuildResult> {
  const branch = branchName(item.id, attempt);
  return buildWithTirion(item, branch);
}
