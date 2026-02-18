"use client";

import { useMemo } from "react";
import type { DashboardNextBill, DashboardNextIncome } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format, differenceInDays, startOfDay } from "date-fns";

const MONTH_ABBR: Record<string, string> = {
  "01": "Jan", "02": "Feb", "03": "Mar", "04": "Apr", "05": "May", "06": "Jun",
  "07": "Jul", "08": "Aug", "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dec",
};

function monthAbbr(isoDate: string): string {
  const d = new Date(isoDate);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return MONTH_ABBR[m] ?? "—";
}

interface NextPaymentCardProps {
  nextBills: DashboardNextBill[];
  nextIncomes: DashboardNextIncome[];
}

export function NextPaymentCard({ nextBills, nextIncomes }: NextPaymentCardProps) {
  const { dueDate, daysRemaining } = useMemo(() => {
    const bill = nextBills[0];
    const income = nextIncomes[0];
    if (bill?.due_date) {
      const d = startOfDay(new Date(bill.due_date));
      const days = differenceInDays(d, startOfDay(new Date()));
      return {
        dueDate: bill.due_date,
        daysRemaining: Math.max(0, days),
      };
    }
    if (income?.next_date) {
      const d = startOfDay(new Date(income.next_date));
      const days = differenceInDays(d, startOfDay(new Date()));
      return {
        dueDate: income.next_date,
        daysRemaining: Math.max(0, days),
      };
    }
    return { dueDate: null, daysRemaining: null };
  }, [nextBills, nextIncomes]);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Next payment</CardTitle>
      </CardHeader>
      <CardContent>
        {!dueDate && daysRemaining === null ? (
          <p className="text-sm text-muted-foreground">No upcoming payment.</p>
        ) : (
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">
                {dueDate ? format(new Date(dueDate), "d") : "—"}
              </span>
              <span className="text-muted-foreground">
                {dueDate ? monthAbbr(dueDate) : "—"}
              </span>
            </div>
            <div className="inline-flex items-center rounded-lg bg-primary/10 px-4 py-2">
              <span className="text-lg font-semibold text-primary">
                {daysRemaining ?? "—"} {daysRemaining === 1 ? "day" : "days"} left
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
