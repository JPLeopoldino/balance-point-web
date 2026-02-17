"use client";

import { useDashboard } from "@/hooks/useDashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import Link from "next/link";

export default function UpcomingBills() {
  const { data: dashboard } = useDashboard();
  const nextBill = dashboard?.next_bill;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Upcoming Bill</CardTitle>
        <Link
          href="/bills"
          className="text-sm text-primary hover:underline"
        >
          View all
        </Link>
      </CardHeader>
      <CardContent>
        {nextBill ? (
          <div>
            <p className="text-2xl font-bold">
              ${nextBill.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
            <p className="text-sm text-muted-foreground">{nextBill.name}</p>
            <p className="text-sm text-muted-foreground">
              Due: {format(new Date(nextBill.due_date), "MMM dd, yyyy")}
            </p>
          </div>
        ) : (
          <p className="text-muted-foreground">No upcoming bills</p>
        )}
      </CardContent>
    </Card>
  );
}
