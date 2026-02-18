"use client";

import { useDashboard } from "@/hooks/useDashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import Link from "next/link";

export default function UpcomingBills() {
  const { data: dashboard } = useDashboard();
  const nextBills = dashboard?.next_bills ?? [];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Upcoming Bills</CardTitle>
        <Link
          href="/bills"
          className="text-sm text-primary hover:underline"
        >
          View all
        </Link>
      </CardHeader>
      <CardContent>
        {nextBills.length === 0 ? (
          <p className="text-muted-foreground">No upcoming bills</p>
        ) : (
          <ul className="space-y-3">
            {nextBills.map((bill) => (
              <li
                key={bill.id}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 last:border-0 last:pb-0"
              >
                <div>
                  <p className="font-medium">{bill.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Due: {format(new Date(bill.due_date), "MMM dd, yyyy")}
                  </p>
                </div>
                <p className="text-lg font-semibold">
                  ${bill.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
