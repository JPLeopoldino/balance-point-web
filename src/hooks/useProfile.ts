import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  getProfile,
  updateProfile,
  getConfig,
  updateConfig,
} from "@/lib/api/profile";
import type { Config } from "@/types";
import { toast } from "sonner";

export function useProfile() {
  return useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: (data) => {
      queryClient.setQueryData(["profile"], data);
      router.refresh();
      toast.success("Profile updated successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to update profile"
      );
    },
  });
}

export function useConfig() {
  return useQuery({
    queryKey: ["config"],
    queryFn: getConfig,
  });
}

export function useUpdateConfig() {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: (body: Partial<Config>) => updateConfig(body),
    onSuccess: (data) => {
      queryClient.setQueryData(["config"], data);
      router.refresh();
      toast.success("Settings updated successfully");
    },
    onError: (error: Error & { response?: { data?: { error?: string } } }) => {
      toast.error(
        (error.response?.data as { error?: string })?.error ||
          "Failed to update settings"
      );
    },
  });
}
