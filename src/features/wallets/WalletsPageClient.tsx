"use client";

import { useState } from "react";
import { useAccounts } from "@/hooks/useAccounts";
import { useIncomes } from "@/hooks/useIncomes";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IconPlus } from "@tabler/icons-react";
import { WalletSummary } from "@/features/wallets/WalletSummary";
import { AccountCard } from "@/features/wallets/AccountCard";
import { AddAccountDialog } from "@/features/wallets/AddAccountDialog";
import { EditAccountDialog } from "@/features/wallets/EditAccountDialog";
import { IncomesList } from "@/features/wallets/IncomesList";
import { AddIncomeDialog } from "@/features/wallets/AddIncomeDialog";
import { EditIncomeDialog } from "@/features/wallets/EditIncomeDialog";
import type { Account, Income } from "@/types";

export function WalletsPageClient({
  initialAccounts,
  initialIncomes,
}: {
  initialAccounts: Account[] | null;
  initialIncomes: Income[] | null;
}) {
  const { data: accounts, isLoading: accountsLoading } = useAccounts(initialAccounts);
  const { data: incomes, isLoading: incomesLoading } = useIncomes(initialIncomes);
  const [isAddAccountOpen, setIsAddAccountOpen] = useState(false);
  const [isAddIncomeOpen, setIsAddIncomeOpen] = useState(false);
  const [editAccount, setEditAccount] = useState<Account | null>(null);
  const [editIncome, setEditIncome] = useState<Income | null>(null);

  const activeAccounts = accounts?.filter((a) => a.is_active) ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Wallets</h1>
        <p className="text-muted-foreground">
          Manage your accounts and income sources
        </p>
      </div>

      <WalletSummary />

      <Tabs defaultValue="accounts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="accounts">Accounts</TabsTrigger>
          <TabsTrigger value="incomes">Incomes</TabsTrigger>
        </TabsList>
        <TabsContent value="accounts" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => setIsAddAccountOpen(true)}>
              <IconPlus className="mr-2 h-4 w-4" />
              Add Account
            </Button>
          </div>
          {accountsLoading ? (
            <p className="text-muted-foreground">Loading accounts...</p>
          ) : activeAccounts.length === 0 ? (
            <p className="text-muted-foreground py-8 text-center">
              No accounts yet. Add one to get started.
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {activeAccounts.map((account) => (
                <AccountCard
                  key={account.id}
                  account={account}
                  onEdit={setEditAccount}
                />
              ))}
            </div>
          )}
        </TabsContent>
        <TabsContent value="incomes" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => setIsAddIncomeOpen(true)}>
              <IconPlus className="mr-2 h-4 w-4" />
              Add Income
            </Button>
          </div>
          {incomesLoading ? (
            <p className="text-muted-foreground">Loading incomes...</p>
          ) : (
            <IncomesList
              incomes={incomes?.filter((i) => i.is_active) ?? []}
              onEdit={setEditIncome}
            />
          )}
        </TabsContent>
      </Tabs>

      <AddAccountDialog
        open={isAddAccountOpen}
        onOpenChange={setIsAddAccountOpen}
      />
      <EditAccountDialog
        open={!!editAccount}
        onOpenChange={(open) => !open && setEditAccount(null)}
        account={editAccount}
      />
      <AddIncomeDialog open={isAddIncomeOpen} onOpenChange={setIsAddIncomeOpen} />
      <EditIncomeDialog
        open={!!editIncome}
        onOpenChange={(open) => !open && setEditIncome(null)}
        income={editIncome}
      />
    </div>
  );
}
