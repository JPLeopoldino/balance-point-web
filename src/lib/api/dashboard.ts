import apiClient from "./client";
import type { DashboardResponse, DashboardParams } from "@/types";

const DEFAULT_DASHBOARD_PARAMS: Required<DashboardParams> = {
  limit: 5,
  last_transactions: 5,
  next_incomes: 3,
  projection_months: 3,
};

export async function getDashboard(
  params?: DashboardParams
): Promise<DashboardResponse> {
  const merged = { ...DEFAULT_DASHBOARD_PARAMS, ...params };
  const { data } = await apiClient.get<DashboardResponse>("/dashboard", {
    params: merged,
  });
  return data;
}
