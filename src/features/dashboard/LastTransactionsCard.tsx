"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconRefresh, IconReceipt, IconDotsVertical } from "@tabler/icons-react";
import { formatDistanceToNow } from "date-fns";
import type { Transaction } from "@/types";

interface LastTransactionsCardProps {
  lastTransactions: Transaction[];
}

function formatRelativeTime(dateStr: string): string {
  try {
    return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
  } catch {
    return "";
  }
}

export function LastTransactionsCard({
  lastTransactions,
}: LastTransactionsCardProps) {
  const latest = lastTransactions[0];
  const relativeTime = latest ? formatRelativeTime(latest.date) : "";

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-3 pb-2">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <IconRefresh className="h-4 w-4 text-primary" />
        </div>
        <div className="min-w-0 flex-1">
          <CardTitle className="text-base">Last transaction</CardTitle>
          <p className="text-xs text-muted-foreground">{relativeTime}</p>
        </div>
      </CardHeader>
      <CardContent>
        {lastTransactions.length === 0 ? (
          <p className="text-sm text-muted-foreground">No recent transactions.</p>
        ) : (
          <ul className="space-y-2">
            {lastTransactions.map((tx) => (
              <li
                key={tx.id}
                className="flex items-center gap-3 rounded-lg border bg-muted/50 px-3 py-2.5"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-background">
                  <IconReceipt className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {tx.description || "Transaction"}
                  </p>
                  {tx.amount !== 0 && (
                    <p className="text-xs text-muted-foreground">
                      {tx.amount > 0 ? "+" : ""}$
                      {Math.abs(tx.amount).toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}
                    </p>
                  )}
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                    <IconDotsVertical className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View details</DropdownMenuItem>
                    <DropdownMenuItem>Edit</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
