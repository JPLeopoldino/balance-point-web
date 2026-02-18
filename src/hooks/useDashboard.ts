import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "@/lib/api/dashboard";
import type { DashboardResponse, DashboardParams } from "@/types";

export function useDashboard(
  initialData?: DashboardResponse | null,
  params?: DashboardParams
) {
  return useQuery({
    queryKey: ["dashboard", params],
    queryFn: () => getDashboard(params),
    initialData: initialData ?? undefined,
  });
}
