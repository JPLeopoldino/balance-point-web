import apiClient from "./client";
import type { Bill, Transaction } from "@/types";

export interface ListBillsParams {
  is_active?: boolean;
}

export async function listBills(params?: ListBillsParams): Promise<Bill[]> {
  const { data } = await apiClient.get<Bill[]>("/bills", { params });
  return data;
}

export async function getBill(id: string): Promise<Bill> {
  const { data } = await apiClient.get<Bill>(`/bills/${id}`);
  return data;
}

export type CreateBillBody = Partial<Bill> & {
  name: string;
  amount: number;
};

export type UpdateBillBody = Partial<Bill>;

export async function createBill(body: CreateBillBody): Promise<Bill> {
  const { data } = await apiClient.post<Bill>("/bills", body);
  return data;
}

export async function updateBill(
  id: string,
  body: UpdateBillBody
): Promise<Bill> {
  const { data } = await apiClient.put<Bill>(`/bills/${id}`, body);
  return data;
}

export async function deleteBill(id: string): Promise<void> {
  await apiClient.delete(`/bills/${id}`);
}

export interface PayBillBody {
  account_id?: string;
}

export interface PayBillResponse {
  bill: Bill;
  transaction?: Transaction;
}

export async function payBill(
  id: string,
  body?: PayBillBody
): Promise<PayBillResponse> {
  const { data } = await apiClient.post<PayBillResponse>(
    `/bills/${id}/pay`,
    body ?? {}
  );
  return data;
}

export async function unpayBill(id: string): Promise<void> {
  await apiClient.post(`/bills/${id}/unpay`);
}
