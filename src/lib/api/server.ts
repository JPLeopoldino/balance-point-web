import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getBackendOrigin } from "@/config/server";
import type {
  DashboardResponse,
  DashboardParams,
  Bill,
  Account,
  Income,
  User,
  Config,
} from "@/types";

const DEFAULT_DASHBOARD_PARAMS: Required<DashboardParams> = {
  limit: 5,
  last_transactions: 1,
  next_incomes: 3,
  projection_months: 3,
};

async function fetchWithAuth<T>(
  path: string,
  accessToken: string,
  options?: RequestInit
): Promise<T> {
  const base = getBackendOrigin();
  const url = path.startsWith("http") ? path : `${base}${path.startsWith("/") ? path : `/${path}`}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Server API ${path}: ${res.status} ${text}`);
  }
  return res.json() as Promise<T>;
}

export async function getDashboardData(
  accessToken: string,
  params?: DashboardParams
) {
  "use cache";
  cacheTag("dashboard");
  cacheLife("minutes");
  const merged = { ...DEFAULT_DASHBOARD_PARAMS, ...params };
  const searchParams = new URLSearchParams({
    limit: String(merged.limit),
    last_transactions: String(merged.last_transactions),
    next_incomes: String(merged.next_incomes),
    projection_months: String(merged.projection_months),
  });
  return fetchWithAuth<DashboardResponse>(
    `/api/dashboard?${searchParams}`,
    accessToken
  );
}

export async function getBillsServer(accessToken: string, params?: { is_active?: boolean }) {
  "use cache";
  cacheTag("bills");
  cacheLife("minutes");
  const searchParams = params ? new URLSearchParams(params as Record<string, string>) : "";
  const path = searchParams ? `/api/bills?${searchParams}` : "/api/bills";
  return fetchWithAuth<Bill[]>(path, accessToken);
}

export async function getAccountsServer(accessToken: string) {
  "use cache";
  cacheTag("accounts");
  cacheLife("minutes");
  return fetchWithAuth<Account[]>("/api/accounts", accessToken);
}

export async function getIncomesServer(accessToken: string) {
  "use cache";
  cacheTag("incomes");
  cacheLife("minutes");
  return fetchWithAuth<Income[]>("/api/incomes", accessToken);
}

export async function getProfileServer(accessToken: string) {
  "use cache";
  cacheTag("profile");
  cacheLife("minutes");
  return fetchWithAuth<User>("/api/profile", accessToken);
}

export async function getConfigServer(accessToken: string) {
  "use cache";
  cacheTag("config");
  cacheLife("minutes");
  return fetchWithAuth<Config>("/api/profile/config", accessToken);
}
