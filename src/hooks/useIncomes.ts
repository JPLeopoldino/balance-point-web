import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  listIncomes,
  createIncome,
  updateIncome,
  deleteIncome,
  type CreateIncomeBody,
  type UpdateIncomeBody,
} from "@/lib/api/incomes";
import type { Income } from "@/types";
import { toast } from "sonner";

export function useIncomes(initialData?: Income[] | null) {
  return useQuery({
    queryKey: ["incomes"],
    queryFn: listIncomes,
    initialData: initialData ?? undefined,
  });
}

export function useCreateIncome() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (body: CreateIncomeBody) => createIncome(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["incomes"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      router.refresh();
      toast.success("Income created successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to create income"
      );
    },
  });
}

export function useUpdateIncome() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateIncomeBody }) =>
      updateIncome(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["incomes"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      router.refresh();
      toast.success("Income updated successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to update income"
      );
    },
  });
}

export function useDeleteIncome() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: deleteIncome,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["incomes"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      router.refresh();
      toast.success("Income deleted successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to delete income"
      );
    },
  });
}
