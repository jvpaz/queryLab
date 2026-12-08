import { useCallback, useRef, type ChangeEvent } from "react";
import { importDatabase } from "@/business/database/engine";
import { SqlImportParams } from "@/presentation/types/params";

export function useSqlImport({ nodes, notify, refreshDiagram }: SqlImportParams) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const openFilePicker = useCallback(() => fileInputRef.current?.click(), []);

  const handleFileChange = useCallback(async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;

    let sqlFile: string;
    try {
      sqlFile = await file.text();
    } catch {
      notify("Não foi possível ler o arquivo SQL.");
      return;
    }
    if (!sqlFile.trim()) {
      notify("O arquivo SQL está vazio.");
      return;
    }

    try {
      await importDatabase(new TextEncoder().encode(sqlFile));
    } catch (error) {
      try {
        await refreshDiagram(nodes);
      } catch {
        // Mantém o erro da execução SQL como mensagem principal.
      }
      notify(error instanceof Error ? `Falha na importação: ${error.message}` : "Não foi possível importar o arquivo SQL.");
      return;
    }

    try {
      await refreshDiagram(nodes);
    } catch (error) {
      notify(error instanceof Error
        ? `SQL executado, mas o diagrama não foi atualizado: ${error.message}`
        : "SQL executado, mas o diagrama não foi atualizado.");
      return;
    }

    notify(`Importação concluída: ${file.name}`);
  }, [nodes, notify, refreshDiagram]);

  return { fileInputRef, handleFileChange, openFilePicker };
}
