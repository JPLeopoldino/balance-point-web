import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  listBills,
  createBill,
  updateBill,
  deleteBill,
  payBill,
  unpayBill,
  type CreateBillBody,
  type UpdateBillBody,
} from "@/lib/api/bills";
import type { Bill } from "@/types";
import { toast } from "sonner";

export function useBills(
  params?: { is_active?: boolean },
  initialData?: Bill[] | null
) {
  return useQuery({
    queryKey: ["bills", params],
    queryFn: () => listBills(params),
    initialData: initialData ?? undefined,
  });
}

export function useCreateBill() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (body: CreateBillBody) => createBill(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bills"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      router.refresh();
      toast.success("Bill created successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to create bill"
      );
    },
  });
}

export function useUpdateBill() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateBillBody }) =>
      updateBill(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bills"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      router.refresh();
      toast.success("Bill updated successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to update bill"
      );
    },
  });
}

export function useDeleteBill() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: deleteBill,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bills"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      router.refresh();
      toast.success("Bill deleted successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to delete bill"
      );
    },
  });
}

export type PayBillInput =
  | string
  | { billId: string; accountId?: string };

export function usePayBill() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (input: PayBillInput) => {
      const billId = typeof input === "string" ? input : input.billId;
      const accountId =
        typeof input === "string" ? undefined : input.accountId;
      return payBill(
        billId,
        accountId ? { account_id: accountId } : undefined
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bills"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["accounts"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      router.refresh();
      toast.success("Bill paid successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to pay bill"
      );
    },
  });
}

export function useUnpayBill() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: unpayBill,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bills"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["accounts"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      router.refresh();
      toast.success("Bill unpaid successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to unpay bill"
      );
    },
  });
}
