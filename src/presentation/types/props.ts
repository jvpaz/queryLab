import type { ColumnAction } from "@/business/operations/columns";
import type { ColumnDefinition, TableDefinition } from "@/business/types/database";
import type { TableFlowNode } from "@/presentation/workspace/components/TableNode";
import type { Dispatch, SetStateAction } from "react";

export type RelationModalProps = {
  relationModalPosition: { x: number; y: number };
  relationType: string;
  saveRelationType: (type: string) => void;
};

export type TableUtilsProps = {
    tables:  TableDefinition[];
    setTables: (tables: TableDefinition[]) => void;
    setNodes: Dispatch<SetStateAction<TableFlowNode[]>>;
    notify: (message: string) => void;
    rowCount?: number;
}

export type ColumnEditorProps = {
  column: ColumnDefinition;
  busy: boolean;
  onAction: (action: ColumnAction, value?: string) => void;
  onClose: () => void;
};
