"use client";

import { useState } from "react";
import { FileUpload } from "@/components/FileUpload";
import { SummaryCards } from "@/components/SummaryCards";
import { TransactionTable } from "@/components/TransactionTable";
import { TopCounterparties } from "@/components/TopCounterparties";
import { Transaction } from "@/lib/schemas";
import { calculateSummary, getTopCounterparties } from "@/lib/statement";
import { SkippedRows } from "@/components/SkippedRows";
import { parseCSV, SkippedRow } from "@/lib/parser";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [skippedRows, setSkippedRows] = useState<SkippedRow[]>([]);
  const [hasFile, setHasFile] = useState(false);
  const [fileName, setFileName] = useState<string>("");

  const handleFileSelect = async (file: File) => {
    setIsLoading(true);
    try {
      const result = await parseCSV(file);
      setTransactions(result.transactions);
      setSkippedRows(result.skippedRows);
      setHasFile(true);
      setFileName(file.name);
    } finally {
      setIsLoading(false);
    }
  };

  const summary = calculateSummary(transactions);
  const topCounterparties = getTopCounterparties(transactions);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Аналізатор банківської виписки</h1>
          <p className="mt-1 text-muted-foreground">
            {hasFile
              ? `Файл: ${fileName}`
              : "Завантажте CSV файл для аналізу транзакцій"}
          </p>
        </div>
        <ThemeToggle />
      </div>

      {!hasFile ? (
        <FileUpload onFileSelect={handleFileSelect} isLoading={isLoading} />
      ) : (
        <div className="space-y-8">
          <SummaryCards summary={summary} />

          <SkippedRows rows={skippedRows} />

          <TransactionTable transactions={transactions} />
          <TopCounterparties counterparties={topCounterparties} />

          <button
            onClick={() => {
              setHasFile(false);
              setTransactions([]);
              setSkippedRows([]);
            }}
            className="text-sm text-muted-foreground cursor-pointer underline hover:text-foreground"
          >
            Завантажити інший файл
          </button>
        </div>
      )}
    </main>
  );
}
