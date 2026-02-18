"use client";

import { useMemo, useState } from "react";
import type { DashboardBalanceProjectionMonth } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IconTrendingUp } from "@tabler/icons-react";

const MONTH_NAMES: Record<string, string> = {
  "01": "Jan", "02": "Feb", "03": "Mar", "04": "Apr", "05": "May", "06": "Jun",
  "07": "Jul", "08": "Aug", "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dec",
};

function monthLabel(monthStr: string): string {
  const [, month] = monthStr.split("-");
  return MONTH_NAMES[month ?? ""] ?? month ?? monthStr;
}

interface BalanceProjectionCardProps {
  balanceProjection: DashboardBalanceProjectionMonth[];
}

export function BalanceProjectionCard({ balanceProjection }: BalanceProjectionCardProps) {
  const [period, setPeriod] = useState<string>("monthly");

  const { maxBalance, percentageChange } = useMemo(() => {
    if (!balanceProjection.length) return { maxBalance: 0, percentageChange: 0 };
    const first = balanceProjection[0].projected_balance;
    const last = balanceProjection[balanceProjection.length - 1].projected_balance;
    const maxBalance = Math.max(
      ...balanceProjection.map((m) => m.projected_balance),
      1
    );
    const change =
      first > 0 ? ((last - first) / first) * 100 : (last > 0 ? 100 : 0);
    return { maxBalance, percentageChange: Math.round(change) };
  }, [balanceProjection]);

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-2">
        <CardTitle className="text-base">Balance projection</CardTitle>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="h-8 w-[110px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="quarterly">Quarterly</SelectItem>
            <SelectItem value="yearly">Yearly</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        {!balanceProjection.length ? (
          <p className="text-sm text-muted-foreground">No projection data yet.</p>
        ) : (
          <>
            <div className="flex min-h-[120px] gap-3 items-end">
              {balanceProjection.map((month) => {
                const pct =
                  maxBalance > 0
                    ? (month.projected_balance / maxBalance) * 100
                    : 0;
                const heightPct = Math.max(pct, 8);
                return (
                  <div
                    key={month.month}
                    className="flex flex-1 min-w-0 flex-col items-center gap-1.5"
                  >
                    <span className="text-xs font-medium text-muted-foreground">
                      {monthLabel(month.month)}
                    </span>
                    <div className="relative w-full flex flex-col justify-end rounded-md bg-muted h-24">
                      <div
                        className="w-full rounded-t-md bg-primary/80 transition-all"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {month.projected_balance >= 1000
                        ? `$${(month.projected_balance / 1000).toFixed(1)}k`
                        : `$${month.projected_balance.toLocaleString()}`}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xl font-semibold">{percentageChange}%</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15">
                <IconTrendingUp className="h-3.5 w-3.5 text-primary" />
              </span>
              <span className="text-xs text-muted-foreground">
                vs first month
              </span>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
