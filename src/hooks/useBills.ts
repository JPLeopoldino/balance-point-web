import {
  useQuery,
  useMutation,
  useQueryClient,
  type QueryKey,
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

type PreviousBillsContext = {
  previousBills: [QueryKey, Bill[] | undefined][];
};

function snapshotBillsCache(queryClient: ReturnType<typeof useQueryClient>) {
  return queryClient.getQueriesData<Bill[]>({ queryKey: ["bills"] });
}

function rollbackBillsCache(
  queryClient: ReturnType<typeof useQueryClient>,
  previousBills: PreviousBillsContext["previousBills"]
) {
  previousBills.forEach(([queryKey, data]) => {
    queryClient.setQueryData(queryKey, data);
  });
}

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
    onMutate: async ({ id, body }) => {
      await queryClient.cancelQueries({ queryKey: ["bills"] });
      const previousBills = snapshotBillsCache(queryClient);
      queryClient.setQueriesData<Bill[]>(
        { queryKey: ["bills"] },
        (old) =>
          old?.map((b) => (b.id === id ? { ...b, ...body } : b))
      );
      return { previousBills } satisfies PreviousBillsContext;
    },
    onError: (
      error: Error & { response?: { data?: { error?: string } } },
      _variables,
      context
    ) => {
      if (context?.previousBills) {
        rollbackBillsCache(queryClient, context.previousBills);
      }
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to update bill"
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bills"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      router.refresh();
      toast.success("Bill updated successfully");
    },
  });
}

export function useDeleteBill() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: deleteBill,
    onMutate: async (billId) => {
      await queryClient.cancelQueries({ queryKey: ["bills"] });
      const previousBills = snapshotBillsCache(queryClient);
      queryClient.setQueriesData<Bill[]>(
        { queryKey: ["bills"] },
        (old) => old?.filter((b) => b.id !== billId)
      );
      return { previousBills } satisfies PreviousBillsContext;
    },
    onError: (
      error: Error & { response?: { data?: { error?: string } } },
      _variables,
      context
    ) => {
      if (context?.previousBills) {
        rollbackBillsCache(queryClient, context.previousBills);
      }
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to delete bill"
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bills"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      router.refresh();
      toast.success("Bill deleted successfully");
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
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: ["bills"] });
      const previousBills = snapshotBillsCache(queryClient);
      const billId =
        typeof variables === "string" ? variables : variables.billId;
      queryClient.setQueriesData<Bill[]>(
        { queryKey: ["bills"] },
        (old) =>
          old?.map((b) =>
            b.id === billId
              ? { ...b, is_paid: true, paid_at: new Date().toISOString() }
              : b
          )
      );
      return { previousBills } satisfies PreviousBillsContext;
    },
    onError: (
      error: Error & { response?: { data?: { error?: string } } },
      _variables,
      context
    ) => {
      if (context?.previousBills) {
        rollbackBillsCache(queryClient, context.previousBills);
      }
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to pay bill"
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
  });
}

export function useUnpayBill() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: unpayBill,
    onMutate: async (billId) => {
      await queryClient.cancelQueries({ queryKey: ["bills"] });
      const previousBills = snapshotBillsCache(queryClient);
      queryClient.setQueriesData<Bill[]>(
        { queryKey: ["bills"] },
        (old) =>
          old?.map((b) =>
            b.id === billId
              ? { ...b, is_paid: false, paid_at: null }
              : b
          )
      );
      return { previousBills } satisfies PreviousBillsContext;
    },
    onError: (
      error: Error & { response?: { data?: { error?: string } } },
      _variables,
      context
    ) => {
      if (context?.previousBills) {
        rollbackBillsCache(queryClient, context.previousBills);
      }
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to unpay bill"
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bills"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["accounts"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      router.refresh();
      toast.success("Bill unpaid successfully");
    },
  });
}
