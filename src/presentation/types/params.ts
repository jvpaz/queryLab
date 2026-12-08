import type { TableFlowNode } from "@/presentation/workspace/components/TableNode";
import type { Edge, OnEdgesChange } from "@xyflow/react";
import type { Dispatch, SetStateAction } from "react";
import type { TableDefinition } from "@/business/types/database";

export type CanvasActionsParams = {
  setEdges: Dispatch<SetStateAction<Edge[]>>;
  edges: Edge[];
  onEdgesChange: OnEdgesChange<Edge>;
  setQueryError: (error: string | null) => void;
  setEdgeForRelationType: (edge: Edge | null) => void;
  edgeForRelationType: Edge | null;
  relationType: string;
  setRelationType: (type: string) => void;
  setRelationModalPosition: (position: { x: number; y: number }) => void;
}

export type DatabaseDiagramParams = {
  setNodes: (nodes: TableFlowNode[]) => void;
  setEdges: (edges: Edge[]) => void;
  setSql: (sql: string) => void;
};

export type SqlImportParams = {
  nodes: TableFlowNode[];
  notify: (message: string) => void;
  refreshDiagram: (nodes?: TableFlowNode[]) => Promise<void>;
};


export type QueryHookParams = {
    nodes: TableFlowNode[];
    refreshDiagram: (nodes?: TableFlowNode[]) => Promise<void>;
}

export type WorkspaceActionsParams = {
  notify: (message: string) => void;
  sql: string;
  tables: TableDefinition[];
};
