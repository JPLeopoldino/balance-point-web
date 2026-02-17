import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "@/lib/api/dashboard";
import type { DashboardResponse } from "@/types";

export function useDashboard(initialData?: DashboardResponse | null) {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
    initialData: initialData ?? undefined,
  });
}
