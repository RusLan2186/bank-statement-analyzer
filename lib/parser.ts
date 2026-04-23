import Papa from "papaparse";
import { TransactionSchema, Transaction } from "./schemas";

export interface SkippedRow {
  rowNumber: number;
  reason: string;
  raw: Record<string, unknown>;
}

export interface ParseResult {
  transactions: Transaction[];
  skippedCount: number;
  skippedRows: SkippedRow[];
}

export function parseCSV(file: File): Promise<ParseResult> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,

      complete: (results) => {
        const transactions: Transaction[] = [];
        const skippedRows: SkippedRow[] = [];

        results.data.forEach((row, index) => {
          const result = TransactionSchema.safeParse(row);

          if (result.success) {
            transactions.push(result.data);
          } else {
            const reason =
              result.error?.issues.map((e) => e.message).join(", ") ??
              "Невідома помилка";
            skippedRows.push({
              rowNumber: index + 2,
              reason,
              raw: row as Record<string, unknown>,
            });
          }
        });

        resolve({
          transactions,
          skippedCount: skippedRows.length,
          skippedRows,
        });
      },
    });
  });
}
