import { Transaction } from "./schemas";

export interface StatementSummary {
  totalIncome: number;
  totalExpense: number;
  netResult: number;
  transactionCount: number;
}

export interface TopCounterparty {
  name: string;
  total: number;
}

export function calculateSummary(
  transactions: Transaction[],
): StatementSummary {
  let totalIncome = 0;
  let totalExpense = 0;

  for (const tx of transactions) {
    if (tx.amount > 0) {
      totalIncome += tx.amount;
    } else {
      totalExpense += Math.abs(tx.amount);
    }
  }

  return {
    totalIncome,
    totalExpense,
    netResult: totalIncome - totalExpense,
    transactionCount: transactions.length,
  };
}

export function getTopCounterparties(
  transactions: Transaction[],
  limit = 5,
): TopCounterparty[] {
  const map: Record<string, number> = {};

  for (const tx of transactions) {
    if (tx.amount < 0) {
      map[tx.counterparty] = (map[tx.counterparty] ?? 0) + Math.abs(tx.amount);
    }
  }

  return Object.entries(map)
    .map(([name, total]) => ({ name, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, limit);
}

export function exportToCSV(transactions: Transaction[]): void {
  const escape = (str: string) => `"${str.replace(/"/g, '""')}"`;

  const header = "date,counterparty,description,amount";

  const rows = transactions.map(
    (tx) =>
      `${tx.date},${escape(tx.counterparty)},${escape(tx.description)},${tx.amount}`,
  );

  const csv = [header, ...rows].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "export.csv";
  link.click();

  URL.revokeObjectURL(url);
}
