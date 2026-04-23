"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Transaction } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { exportToCSV } from "@/lib/statement";

interface TransactionTableProps {
  transactions: Transaction[];
}

type FilterType = "all" | "income" | "expense";

function formatAmount(amount: number): string {
  return new Intl.NumberFormat("uk-UA", {
    style: "currency",
    currency: "UAH",
  }).format(Math.abs(amount));
}

export function TransactionTable({ transactions }: TransactionTableProps) {
  const [filter, setFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");

  const filtered = transactions
    .filter((tx) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "income" && tx.amount > 0) ||
        (filter === "expense" && tx.amount < 0);

      const matchesSearch =
        tx.counterparty.toLowerCase().includes(search.toLowerCase()) ||
        tx.description.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    })
    .sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <Input
          placeholder="Пошук по контрагенту або призначенню..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
        <Select
        
          value={filter}
          onValueChange={(v) => setFilter(v as FilterType)}
          
        >
          <SelectTrigger className="cursor-pointer w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Усі</SelectItem>
            <SelectItem value="income">Доходи</SelectItem>
            <SelectItem value="expense">Витрати</SelectItem>
          </SelectContent>
        </Select>

        <Button className="cursor-pointer" variant="outline" onClick={() => exportToCSV(filtered)}>
          Експорт CSV
        </Button>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Дата</TableHead>
              <TableHead>Контрагент</TableHead>
              <TableHead>Призначення</TableHead>
              <TableHead>Тип</TableHead>
              <TableHead className="text-right pr-4">Сума</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center text-muted-foreground py-8"
                >
                  Транзакцій не знайдено
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((tx, index) => (
                <TableRow key={index}>
                  <TableCell className="text-muted-foreground">
                    {tx.date}
                  </TableCell>
                  <TableCell className="font-medium">
                    {tx.counterparty}
                  </TableCell>
                  <TableCell>{tx.description}</TableCell>
                  <TableCell>
                    <Badge variant={tx.amount > 0 ? "default" : "destructive"}>
                      {tx.amount > 0 ? "Дохід" : "Витрата"}
                    </Badge>
                  </TableCell>
                  <TableCell
                    className={cn(
                      "text-right font-medium",
                      tx.amount > 0 ? "text-green-600" : "text-red-600",
                    )}
                  >
                    {tx.amount > 0 ? "+" : "-"}
                    {formatAmount(tx.amount)}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
