import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  listAccounts,
  getAccount,
  getAccountSummary,
  createAccount,
  updateAccount,
  deleteAccount,
} from "@/lib/api/accounts";
import type { Account } from "@/types";
import { toast } from "sonner";

export function useAccounts(initialData?: Account[] | null) {
  return useQuery({
    queryKey: ["accounts"],
    queryFn: listAccounts,
    initialData: initialData ?? undefined,
  });
}

export function useAccount(id: string | null) {
  return useQuery({
    queryKey: ["accounts", id],
    queryFn: () => getAccount(id!),
    enabled: !!id,
  });
}

export function useAccountSummary(id: string | null) {
  return useQuery({
    queryKey: ["accounts", id, "summary"],
    queryFn: () => getAccountSummary(id!),
    enabled: !!id,
  });
}

export function useCreateAccount() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (body: Partial<Account> & { name: string }) =>
      createAccount(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["accounts"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      router.refresh();
      toast.success("Account created successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to create account"
      );
    },
  });
}

export function useUpdateAccount() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: Partial<Account> }) =>
      updateAccount(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["accounts"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      router.refresh();
      toast.success("Account updated successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to update account"
      );
    },
  });
}

export function useDeleteAccount() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: deleteAccount,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["accounts"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      router.refresh();
      toast.success("Account deleted successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to delete account"
      );
    },
  });
}
