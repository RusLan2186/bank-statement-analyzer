import { describe, it, expect } from "vitest";
import { calculateSummary, getTopCounterparties } from "../lib/statement";
import { Transaction } from "../lib/schemas";

const mockTransactions: Transaction[] = [
  {
    date: "2025-01-15",
    counterparty: "ТОВ Альфа",
    description: "Оплата",
    amount: 15000,
  },
  {
    date: "2025-01-16",
    counterparty: "ФОП Петренко",
    description: "Повернення",
    amount: -5000,
  },
  {
    date: "2025-01-18",
    counterparty: "Сільпо",
    description: "Канцтовари",
    amount: -1250.5,
  },
  {
    date: "2025-01-19",
    counterparty: "Розетка",
    description: "Техніка",
    amount: -3000,
  },
  {
    date: "2025-01-20",
    counterparty: "ТОВ Бета",
    description: "Послуги",
    amount: 8000,
  },
  {
    date: "2025-01-21",
    counterparty: "Сільпо",
    description: "Продукти",
    amount: -800,
  },
];

describe("calculateSummary", () => {
  it("правильно рахує доходи, витрати та результат", () => {
    const summary = calculateSummary(mockTransactions);

    expect(summary.totalIncome).toBe(23000);
    expect(summary.totalExpense).toBeCloseTo(10050.5);
    expect(summary.netResult).toBeCloseTo(12949.5);
    expect(summary.transactionCount).toBe(6);
  });
});

describe("getTopCounterparties", () => {
  it("повертає топ контрагентів за витратами", () => {
    const top = getTopCounterparties(mockTransactions);

    expect(top[0].name).toBe("ФОП Петренко");
    expect(top[0].total).toBe(5000);
    expect(top[1].name).toBe("Розетка");
    expect(top[1].total).toBe(3000);
  });

  it("не включає доходи", () => {
    const top = getTopCounterparties(mockTransactions);
    const names = top.map((t) => t.name);

    expect(names).not.toContain("ТОВ Альфа");
    expect(names).not.toContain("ТОВ Бета");
  });
});
