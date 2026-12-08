import { useRef } from "react";
import { useReactFlow } from "@xyflow/react";
import { addTextColumn, nextColumnName } from "@/business/operations/tables";
import { useWorkspaceStore } from "@/business/state/workspace";
import type { ColumnDefinition } from "@/business/types/database";
import type { TableFlowNode } from "../components/TableNode";

export function useAddColumn(tableName: string, columns: ColumnDefinition[]) {
  const { updateNodeData } = useReactFlow<TableFlowNode>();
  const savingRef = useRef(false);

  return async () => {
    if (savingRef.current) return;
    savingRef.current = true;

    try {
      const columnName = nextColumnName(columns.map((column) => column.name));
      await addTextColumn(tableName, columnName);

      const updatedColumns = [...columns, { name: columnName, type: "text", nullable: true }];
      updateNodeData(tableName, { columns: updatedColumns });
      useWorkspaceStore.getState().updateTableColumns(tableName, updatedColumns);
      useWorkspaceStore.getState().setQueryError(null);
    } catch (error) {
      console.error("Erro adicionando coluna:", error);
      useWorkspaceStore
        .getState()
        .setQueryError("Não foi possível adicionar a coluna à tabela.");
    } finally {
      savingRef.current = false;
    }
  };
}
