import { useState } from "react";
import { useReactFlow, type Node } from "@xyflow/react";
import { getSchema } from "@/business/database/engine";
import { mutateColumn as changeColumn, type ColumnAction } from "@/business/operations/columns";
import { useWorkspaceStore } from "@/business/state/workspace";
import type { TableDefinition } from "@/business/types/database";

export type { ColumnAction } from "@/business/operations/columns";

export function useColumnActions(table: TableDefinition) {
  const [busy, setBusy] = useState(false);
  const { updateNodeData } = useReactFlow<Node<TableDefinition, "table">>();

  const refreshSchema = async () => {
    const schema = await getSchema();
    const latestTables = schema.map((item) => {
      const oldTables = useWorkspaceStore.getState().tables.find((candidate) => candidate.name === item.name);
      return oldTables ? { ...item, position: oldTables.position } : item;
    });
    useWorkspaceStore.getState().setTables(latestTables);
    const updatedTable = latestTables.find((item) => item.name === table.name);
    if (updatedTable) updateNodeData(table.id, updatedTable);
  };

    //Arrumar possível confusão com tipo value, que no momento pode ser tanto o novo nome da coluna quanto o novo tipo da coluna, dependendo do action.
  const mutateColumn = async (columnName: string, action: ColumnAction, value = "") => {
    if (busy) return;
    const column = table.columns.find((item) => item.name === columnName);
    if (!column) return;

    setBusy(true);
    try {
      await changeColumn(table, column, action, value);

      await refreshSchema();
      useWorkspaceStore.getState().setQueryError(null);
    } catch (error) {
      useWorkspaceStore.getState().setQueryError(error instanceof Error ? error.message : "Não foi possível alterar a coluna.");
    } finally {
      setBusy(false);
    }
  };

  return { busy, mutateColumn };
}
