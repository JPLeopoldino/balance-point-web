"use client";

import type { Account } from "@/types";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IconPencil, IconTrash } from "@tabler/icons-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useDeleteAccount, useAccountSummary } from "@/hooks/useAccounts";
import { getAccountIcon } from "@/features/wallets/account-icon";

interface AccountCardProps {
  account: Account;
  onEdit: (account: Account) => void;
}

export function AccountCard({ account, onEdit }: AccountCardProps) {
  const deleteAccount = useDeleteAccount();
  const { data: summary } = useAccountSummary(account.id);

  const debitBalance = account.debit_balance ?? 0;
  const creditUsed = account.credit_used ?? 0;
  const creditLimit = account.credit_limit ?? 0;
  const totalInvested = summary?.total_invested ?? 0;
  const netBalance = debitBalance - creditUsed;
  const totalForBar = Math.max(debitBalance, 1);
  const availablePct = debitBalance > 0 ? (Math.max(0, netBalance) / totalForBar) * 100 : 0;
  const usedPct = debitBalance > 0 ? (Math.min(debitBalance, creditUsed) / totalForBar) * 100 : 0;

  const IconComponent = getAccountIcon(account.icon);
  const borderColor = account.color ?? undefined;

  return (
    <Card
      className={borderColor ? "" : ""}
      style={borderColor ? { borderLeftWidth: "4px", borderLeftColor: borderColor } : undefined}
    >
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <IconComponent className="h-5 w-5 shrink-0 text-muted-foreground" />
          <div>
            <h3 className="font-semibold">{account.name}</h3>
            {account.description && (
              <p className="text-xs text-muted-foreground">
                {account.description}
              </p>
            )}
          </div>
        </div>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onEdit(account)}
          >
            <IconPencil className="h-4 w-4" />
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive"
              >
                <IconTrash className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete account?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete &quot;{account.name}&quot;. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={() => deleteAccount.mutate(account.id)}
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
          <span className="text-muted-foreground">Debit balance</span>
          <span className="font-medium text-right">
            {account.currency}{" "}
            {debitBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </span>
          {totalInvested > 0 && (
            <>
              <span className="text-muted-foreground">Invested</span>
              <span className="font-medium text-right">
                {account.currency}{" "}
                {totalInvested.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </>
          )}
          <span className="text-muted-foreground">Credit</span>
          <span className="font-medium text-right">
            {account.currency}{" "}
            {creditUsed.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            {creditLimit > 0 && (
              <span className="text-muted-foreground font-normal">
                {" "}
                / {creditLimit.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            )}
          </span>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Total vs available</span>
          </div>
          <div className="flex h-2 w-full overflow-hidden rounded bg-muted">
            <div
              className="bg-green-600 shrink-0 transition-all"
              style={{ width: `${availablePct}%` }}
            />
            <div
              className="bg-amber-600 shrink-0 transition-all"
              style={{ width: `${usedPct}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
