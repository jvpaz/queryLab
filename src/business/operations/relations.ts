import { getDatabase } from "@/business/database/engine";
import { handleQuote } from "@/business/sql/handleQuote";

export async function createForeignKey(
  source: string,
  sourceColumn: string,
  target: string,
  targetColumn: string,
) {
  const db = await getDatabase();
  try {
    await db.exec(
      `ALTER TABLE ${handleQuote(source)} ADD FOREIGN KEY (${handleQuote(sourceColumn)}) REFERENCES ${handleQuote(target)} (${handleQuote(targetColumn)});`,
    );
  } catch {
    await db.exec(
      `ALTER TABLE ${handleQuote(target)} ADD FOREIGN KEY (${handleQuote(targetColumn)}) REFERENCES ${handleQuote(source)} (${handleQuote(sourceColumn)});`,
    );
  }
}
