import apiClient from "./client";
import type { Account, AccountWithInvestments } from "@/types";

export interface AccountSummaryResponse extends Account {
  total_balance: number;
  available_credit: number;
  total_invested: number;
}

export async function listAccounts(): Promise<Account[]> {
  const { data } = await apiClient.get<Account[]>("/accounts");
  return data;
}

export async function getAccount(
  id: string
): Promise<AccountWithInvestments> {
  const { data } = await apiClient.get<AccountWithInvestments>(
    `/accounts/${id}`
  );
  return data;
}

export async function getAccountSummary(
  id: string
): Promise<AccountSummaryResponse> {
  const { data } = await apiClient.get<AccountSummaryResponse>(
    `/accounts/${id}/summary`
  );
  return data;
}

export async function createAccount(
  body: Partial<Account> & { name: string }
): Promise<Account> {
  const { data } = await apiClient.post<Account>("/accounts", body);
  return data;
}

export async function updateAccount(
  id: string,
  body: Partial<Account>
): Promise<Account> {
  const { data } = await apiClient.put<Account>(`/accounts/${id}`, body);
  return data;
}

export async function deleteAccount(id: string): Promise<void> {
  await apiClient.delete(`/accounts/${id}`);
}
