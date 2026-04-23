import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatementSummary } from "@/lib/statement"
import { cn } from "@/lib/utils"

interface SummaryCardsProps {
  summary: StatementSummary
}

function formatAmount(amount: number): string {
  return new Intl.NumberFormat("uk-UA", {
    style: "currency",
    currency: "UAH",
  }).format(amount)
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const { totalIncome, totalExpense, netResult, transactionCount } = summary

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Загальний дохід
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-green-600">{formatAmount(totalIncome)}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Загальна витрата
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-red-600">{formatAmount(totalExpense)}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Чистий результат
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className={cn("text-2xl font-bold", netResult >= 0 ? "text-green-600" : "text-red-600")}>
            {formatAmount(netResult)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Кількість транзакцій
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{transactionCount}</p>
        </CardContent>
      </Card>
    </div>
  )
}