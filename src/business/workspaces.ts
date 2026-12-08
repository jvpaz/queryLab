import { saveWorkspace } from "@/persistence/indexedDb/workspaces";
import type { WorkspaceSnapshot } from "@/business/types/database";

export async function saveWorkspaceSnapshot(snapshot: WorkspaceSnapshot) {
  await saveWorkspace(snapshot);
}
