import { executeBatch, getDatabase } from "@/business/database/engine";
import { handleQuote } from "@/business/sql/handleQuote";
import type { ColumnDefinition, TableDefinition } from "@/business/types/database";

export type ColumnAction = "rename" | "delete" | "nullable" | "primary" | "alter";

const allowedColumnTypes = new Set([
  "smallint", "integer", "bigint", "serial", "numeric", "real", "double precision",
  "text", "varchar", "char", "date", "time", "timestamp", "timestamptz", "interval",
  "boolean", "uuid", "json", "jsonb", "bytea",
]);

export async function mutateColumn(
  table: TableDefinition,
  column: ColumnDefinition,
  action: ColumnAction,
  value = "",
) {
  const tableSql = handleQuote(table.name);
  const columnSql = handleQuote(column.name);

  if (action === "rename") {
    const trimmedName = value.trim();
    if (!trimmedName || trimmedName === column.name) return;
    await executeBatch(`ALTER TABLE ${tableSql} RENAME COLUMN ${columnSql} TO ${handleQuote(trimmedName)};`);
  } else if (action === "delete") {
    await executeBatch(`ALTER TABLE ${tableSql} DROP COLUMN ${columnSql};`);
  } else if (action === "nullable") {
    const nullableAction = column.nullable === false ? "DROP NOT NULL" : "SET NOT NULL";
    await executeBatch(`ALTER TABLE ${tableSql} ALTER COLUMN ${columnSql} ${nullableAction};`);
  } else if (action === "alter") {
    if (!allowedColumnTypes.has(value)) throw new Error("Tipo de coluna inválido.");
    if (value !== column.type) {
      await executeBatch(`ALTER TABLE ${tableSql} ALTER COLUMN ${columnSql} TYPE ${value} USING ${columnSql}::${value};`);
    }
  } else if (action === "primary") {
    const db = await getDatabase();
    if (column.primaryKey) {
      const constraints = await db.query<{ constraint_name: string }>(
        "SELECT conname AS constraint_name FROM pg_constraint WHERE conrelid = to_regclass($1) AND contype = 'p'",
        [table.name],
      );
      const constraint = constraints.rows[0]?.constraint_name;
      if (constraint) await executeBatch(`ALTER TABLE ${tableSql} DROP CONSTRAINT ${handleQuote(constraint)};`);
    } else {
      await executeBatch(`ALTER TABLE ${tableSql} ADD PRIMARY KEY (${columnSql});`);
    }
  }
}
