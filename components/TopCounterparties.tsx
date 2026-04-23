import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TopCounterparty } from "@/lib/statement";

interface TopCounterpartiesProps {
  counterparties: TopCounterparty[];
}

function formatAmount(amount: number): string {
  return new Intl.NumberFormat("uk-UA", {
    style: "currency",
    currency: "UAH",
  }).format(amount);
}

export function TopCounterparties({ counterparties }: TopCounterpartiesProps) {
  if (counterparties.length === 0) return null;

  const maxTotal = counterparties[0].total;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Топ-5 контрагентів за витратами</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {counterparties.map((cp, index) => (
            <div key={cp.name} className="flex items-center gap-4">
              <span className="w-6 text-sm font-bold text-muted-foreground">
                {index + 1}
              </span>
              <div className="flex-1">
                <div className="mb-1 flex justify-between">
                  <span className="text-sm font-medium">{cp.name}</span>
                  <span className="text-sm font-bold text-red-600">
                    {formatAmount(cp.total)}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div
                    className="h-2 rounded-full bg-red-500"
                    style={{ width: `${(cp.total / maxTotal) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
