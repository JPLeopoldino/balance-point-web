"use client";

import { useAuthStore } from "@/store/authStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  IconCoin,
  IconCreditCard,
  IconTrendingUp,
  IconWallet,
} from "@tabler/icons-react";
import { format } from "date-fns";
import MoneyChart from "@/features/dashboard/MoneyChart";
import UpcomingBills from "@/features/dashboard/UpcomingBills";
import { BalanceProjectionCard } from "@/features/dashboard/BalanceProjectionCard";
import { NextPaymentCard } from "@/features/dashboard/NextPaymentCard";
import { LastTransactionsCard } from "@/features/dashboard/LastTransactionsCard";
import { useDashboard } from "@/hooks/useDashboard";
import type { DashboardResponse, User } from "@/types";

function StatsCard({
  title,
  value,
  icon,
  description,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  description?: string;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          ${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </div>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}

export function DashboardPageClient({
  initialDashboard,
  initialUser,
}: {
  initialDashboard: DashboardResponse | null;
  initialUser: User | null;
}) {
  const user = useAuthStore((state) => state.user);
  const displayUser = user ?? initialUser;
  const { data: dashboard } = useDashboard(initialDashboard);

  const firstName = displayUser?.name?.split(" ")[0] || "there";
  const nextIncome = dashboard?.next_incomes?.[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, {firstName}!</h1>
        <p className="text-muted-foreground">
          Here&apos;s your financial overview for today
        </p>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Money"
          value={dashboard?.total_money ?? 0}
          icon={<IconCoin className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="Available Money"
          value={dashboard?.available_money ?? 0}
          icon={<IconWallet className="h-4 w-4 text-muted-foreground" />}
          description="After pending bills"
        />
        <StatsCard
          title="Available this month"
          value={dashboard?.available_money_current_month ?? 0}
          icon={<IconWallet className="h-4 w-4 text-muted-foreground" />}
          description="After current month bills"
        />
        <StatsCard
          title="Available Credit"
          value={dashboard?.available_credit ?? 0}
          icon={<IconCreditCard className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="Total Invested"
          value={dashboard?.total_invested ?? 0}
          icon={<IconTrendingUp className="h-4 w-4 text-muted-foreground" />}
        />
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <NextPaymentCard
          nextBills={dashboard?.next_bills ?? []}
          nextIncomes={dashboard?.next_incomes ?? []}
        />
        <BalanceProjectionCard
          balanceProjection={dashboard?.balance_projection ?? []}
        />
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Money Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <MoneyChart
              totalMoney={dashboard?.total_money ?? 0}
              availableMoney={dashboard?.available_money ?? 0}
            />
          </CardContent>
        </Card>
        <UpcomingBills />
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <LastTransactionsCard
          lastTransactions={dashboard?.last_transactions ?? []}
        />
        <Card>
          <CardHeader>
            <CardTitle>Next Income</CardTitle>
          </CardHeader>
          <CardContent>
            {nextIncome ? (
              <div>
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
                  Expected:{" "}
                  {format(
                    new Date(nextIncome.next_date),
                    "MMM dd, yyyy"
                  )}
                </p>
              </div>
            ) : (
              <p className="text-muted-foreground">No upcoming income</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Active Accounts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {dashboard?.active_accounts_count ?? 0}
            </p>
            <p className="text-sm text-muted-foreground">Total accounts</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
