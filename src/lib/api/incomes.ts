import apiClient from "./client";
import type { Income } from "@/types";

export type CreateIncomeBody = Partial<Income> & {
  name: string;
  amount: number;
};

export type UpdateIncomeBody = Partial<Income>;

export async function listIncomes(): Promise<Income[]> {
  const { data } = await apiClient.get<Income[]>("/incomes");
  return data;
}

export async function getIncome(id: string): Promise<Income> {
  const { data } = await apiClient.get<Income>(`/incomes/${id}`);
  return data;
}

export async function createIncome(body: CreateIncomeBody): Promise<Income> {
  const { data } = await apiClient.post<Income>("/incomes", body);
  return data;
}

export async function updateIncome(
  id: string,
  body: UpdateIncomeBody
): Promise<Income> {
  const { data } = await apiClient.put<Income>(`/incomes/${id}`, body);
  return data;
}

export async function deleteIncome(id: string): Promise<void> {
  await apiClient.delete(`/incomes/${id}`);
}
