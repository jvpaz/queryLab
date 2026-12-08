import { executeSql } from "@/business/database/engine";
import { useWorkspaceStore } from "@/business/state/workspace";
import { useCallback } from "react";
import { QueryHookParams } from "@/presentation/types/params";


export function useQueryHooks({nodes, refreshDiagram}: QueryHookParams) {
    
  const runStarted = useWorkspaceStore((state) => state.runStarted);
  const setResult = useWorkspaceStore((state) => state.setResult);
  const sql = useWorkspaceStore((state) => state.sql);
  const setQueryError = useWorkspaceStore((state) => state.setQueryError);
    const runQuery = useCallback(async () => {
        if (!sql.trim()) return;
        runStarted();
        try {
          const queryResult = await executeSql(sql);
          await refreshDiagram(nodes);
          setResult(queryResult);
        } catch (error) {
          setQueryError(
            error instanceof Error ? error.message : "Erro ao executar SQL.",
          );
        }
      }, [nodes, refreshDiagram, runStarted, setQueryError, setResult, sql]);

    return { runQuery };
}
