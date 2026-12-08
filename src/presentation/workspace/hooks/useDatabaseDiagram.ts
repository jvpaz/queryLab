import { useCallback, useEffect, useState } from "react";
import { executeBatch, getDatabase, getForeignKeys, getSchema } from "@/business/database/engine";
import { useWorkspaceStore } from "@/business/state/workspace";
import type { TableFlowNode } from "../components/TableNode";
import { seedSql } from "@/business/data/sample";
import { DatabaseDiagramParams } from "@/presentation/types/params";

const seedDatabase = false;
const initialSql =
  "SELECT\n  c.name AS cliente,\n  COUNT(o.id) AS total_pedidos,\n  ROUND(SUM(o.total), 2) AS valor_total\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id\nORDER BY valor_total DESC;";

export function useDatabaseDiagram({ setNodes, setEdges, setSql }: DatabaseDiagramParams) {
  const [ready, setReady] = useState(false);
  const setTables = useWorkspaceStore((state) => state.setTables);
  const setQueryError = useWorkspaceStore((state) => state.setQueryError);

  const refreshDiagram = useCallback(async (currentNodes: TableFlowNode[] = []) => {
    const schema = await getSchema();
    const previousPositions = new Map(currentNodes.map((node) => [node.id, node.position]));
    const tables = schema.map((table) => ({
      ...table,
      position: previousPositions.get(table.id) ?? table.position,
    }));

    setTables(tables);
    setNodes(tables.map((table) => ({
      id: table.id,
      type: "table",
      position: table.position,
      data: table,
    })));

    const foreignKeys = (
      await Promise.all(tables.map((table) => getForeignKeys(table.name)))
    ).flat();
    setEdges(foreignKeys.map((foreignKey) => ({
      id: foreignKey.id,
      source: foreignKey.tableOrigin,
      target: foreignKey.table,
      sourceHandle: foreignKey.to,
      targetHandle: foreignKey.targetHandle,
      type: "relation",
      style: { stroke: "#596373" },
    })));
  }, [setEdges, setNodes, setTables]);

  useEffect(() => {
    let active = true;

    async function initializeDatabase() {
      try {
        await getDatabase();
        if (seedDatabase) await executeBatch(seedSql);
        if (!active) return;

        await refreshDiagram();
        if (!active) return;

        if (seedDatabase) setSql(initialSql);
        setReady(true);
      } catch (error) {
        setQueryError(error instanceof Error ? error.message : "Falha ao iniciar PostgreSQL.");
      }
    }

    void initializeDatabase();
    return () => {
      active = false;
    };
  }, [refreshDiagram, setQueryError, setSql]);

  return { ready, refreshDiagram };
}
