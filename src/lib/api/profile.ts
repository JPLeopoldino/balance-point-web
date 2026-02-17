import apiClient from "./client";
import type { User, Config } from "@/types";

export async function getProfile(): Promise<User> {
  const { data } = await apiClient.get<User>("/profile");
  return data;
}

export async function updateProfile(body: {
  name?: string;
  email?: string;
}): Promise<User> {
  const { data } = await apiClient.put<User>("/profile", body);
  return data;
}

export async function getConfig(): Promise<Config> {
  const { data } = await apiClient.get<Config>("/profile/config");
  return data;
}

export async function updateConfig(
  body: Partial<
    Pick<
      Config,
      | "language"
      | "theme"
      | "currency"
      | "timezone"
      | "notification_enabled"
      | "notification_days_before"
    >
  >
): Promise<Config> {
  const { data } = await apiClient.put<Config>("/profile/config", body);
  return data;
}
