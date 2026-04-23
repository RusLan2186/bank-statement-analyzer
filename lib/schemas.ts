import { z } from "zod";

export const TransactionSchema = z.object({
  date: z.string().min(1, "Дата обов'язкова"),
  counterparty: z.string().min(1, "Контрагент обов'язковий"),
  description: z.string().min(1, "Опис обов'язковий"),
  amount: z.coerce.number({ error: "Сума повинна бути числом" }),
});

export type Transaction = z.infer<typeof TransactionSchema>;
