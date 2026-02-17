import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { WalletsPageClient } from "@/features/wallets/WalletsPageClient";
import { getAccessToken } from "@/lib/supabase/server";
import { getAccountsServer, getIncomesServer } from "@/lib/api/server";

function WalletsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-9 w-48" />
        <Skeleton className="h-5 w-96" />
      </div>
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

async function WalletsContent() {
  const accessToken = await getAccessToken();
  if (!accessToken) {
    redirect("/login");
  }
  const [accounts, incomes] = await Promise.all([
    getAccountsServer(accessToken),
    getIncomesServer(accessToken),
  ]);
  return (
    <WalletsPageClient
      initialAccounts={accounts}
      initialIncomes={incomes}
    />
  );
}

export default function WalletsPage() {
  return (
    <Suspense fallback={<WalletsSkeleton />}>
      <WalletsContent />
    </Suspense>
  );
}
