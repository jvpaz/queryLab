import { executeBatch } from "@/business/database/engine";
import { handleQuote } from "@/business/sql/handleQuote";
import { useWorkspaceStore } from "@/business/state/workspace";

export function nextColumnName(existingNames: string[]) {
  const names = new Set(existingNames);
  let suffix = 1;
  while (names.has(`nova_coluna_${suffix}`)) suffix += 1;
  return `nova_coluna_${suffix}`;
}

export async function createTable(name: string) {
  await executeBatch(
    `CREATE TABLE ${handleQuote(name)} (id INTEGER PRIMARY KEY, nome TEXT);`,
  );
}

export async function deleteTable(name: string) {
  await executeBatch(`DROP TABLE IF EXISTS ${handleQuote(name)} CASCADE;`);
}

export async function addTextColumn(tableName: string, columnName: string) {
  await executeBatch(
    `ALTER TABLE ${handleQuote(tableName)} ADD COLUMN ${handleQuote(columnName)} TEXT;`,
  );
}

export async function renameTable(oldName: string, newName: string) {
  await executeBatch(
    `ALTER TABLE ${handleQuote(oldName)} RENAME TO ${handleQuote(newName)};`,
  );
  useWorkspaceStore.getState().updateTableName(oldName, newName);
}
