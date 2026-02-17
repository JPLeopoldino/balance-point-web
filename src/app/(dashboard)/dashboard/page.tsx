import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardPageClient } from "@/features/dashboard/DashboardPageClient";
import { getAccessToken } from "@/lib/supabase/server";
import {
  getDashboardData,
  getProfileServer,
  getAccountsServer,
} from "@/lib/api/server";

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-20 w-full" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-32 w-full" />
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Skeleton className="h-80 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    </div>
  );
}

async function DashboardContent() {
  const accessToken = await getAccessToken();
  if (!accessToken) {
    redirect("/login");
  }
  const [dashboard, user, accounts] = await Promise.all([
    getDashboardData(accessToken),
    getProfileServer(accessToken),
    getAccountsServer(accessToken),
  ]);
  return (
    <DashboardPageClient
      initialDashboard={dashboard}
      initialUser={user}
      initialAccounts={accounts}
    />
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
