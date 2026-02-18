"use client";

import { useAccounts } from "@/hooks/useAccounts";
import { useIncomes } from "@/hooks/useIncomes";
import { useDashboard } from "@/hooks/useDashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WalletBalanceBar } from "@/features/wallets/WalletBalanceBar";
import { format } from "date-fns";

export function WalletSummary() {
  const { data: dashboard } = useDashboard();
  const { data: incomes } = useIncomes();

  const totalIncome =
    incomes?.filter((i) => i.is_active).reduce((sum, i) => sum + i.amount, 0) ??
    0;

  const totalMoney = dashboard?.total_money ?? 0;
  const availableMoney = dashboard?.available_money ?? 0;
  const nextIncome = dashboard?.next_incomes?.[0] ?? null;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Total balance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <WalletBalanceBar
            totalMoney={totalMoney}
            availableMoney={availableMoney}
          />
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Total income
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              $
              {totalIncome.toLocaleString("en-US", {
                minimumFractionDigits: 2,
              })}
            </p>
            <p className="text-xs text-muted-foreground">
              Sum of active income sources
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Next income
            </CardTitle>
          </CardHeader>
          <CardContent>
            {nextIncome ? (
              <>
                <p className="text-2xl font-bold">
                  $
                  {nextIncome.amount.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </p>
                <p className="text-sm text-muted-foreground">
                  {nextIncome.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {format(
                    new Date(nextIncome.next_date),
                    "MMM dd, yyyy"
                  )}
                </p>
              </>
            ) : (
              <p className="text-muted-foreground">No upcoming income</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
