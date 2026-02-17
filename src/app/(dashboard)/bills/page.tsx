import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { BillsPageClient } from "@/features/bills/BillsPageClient";
import { getAccessToken } from "@/lib/supabase/server";
import { getBillsServer } from "@/lib/api/server";

function BillsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-10 w-28" />
      </div>
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}

async function BillsContent() {
  const accessToken = await getAccessToken();
  if (!accessToken) {
    redirect("/login");
  }
  const bills = await getBillsServer(accessToken);
  return <BillsPageClient initialBills={bills} />;
}

export default function BillsPage() {
  return (
    <Suspense fallback={<BillsSkeleton />}>
      <BillsContent />
    </Suspense>
  );
}
