import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SkippedRow } from "@/lib/parser"

interface SkippedRowsProps {
  rows: SkippedRow[]
}

export function SkippedRows({ rows }: SkippedRowsProps) {
  if (rows.length === 0) return null

  return (
    <div className=" border border-yellow-200">
      <div className=" border-b border-yellow-200 bg-yellow-50 px-4 py-3">
        <p className="text-sm font-medium text-yellow-800">
          ⚠️ Пропущено {rows.length} рядків через помилки парсингу
        </p>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-24">Рядок №</TableHead>
            <TableHead>Причина</TableHead>
            <TableHead>Дата</TableHead>
            <TableHead>Контрагент</TableHead>
            <TableHead>Сума</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.rowNumber} className="bg-yellow-50/50">
              <TableCell className="font-medium">{row.rowNumber}</TableCell>
              <TableCell className="text-red-600">{row.reason}</TableCell>
              <TableCell className="font-medium">
                {String(row.raw.date ?? "—")}
              </TableCell>
              <TableCell className="font-medium">
                {String(row.raw.counterparty ?? "—")}
              </TableCell>
              <TableCell className="font-medium">
                {String(row.raw.amount ?? "—")}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}