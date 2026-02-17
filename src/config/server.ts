import "server-only";
import { z } from "zod";
import { env } from "./env";

const serverEnvSchema = z.object({
  API_BACKEND_URL: z
    .string()
    .transform((s) => s?.trim() || undefined)
    .optional()
    .refine((s) => !s || z.string().url().safeParse(s).success, "API_BACKEND_URL must be a valid URL"),
});

const serverEnv = serverEnvSchema.safeParse({
  API_BACKEND_URL: process.env.API_BACKEND_URL,
});

if (!serverEnv.success) {
  const message = serverEnv.error.issues
    .map((e) => `${e.path.join(".")}: ${e.message}`)
    .join("; ");
  throw new Error(`Server environment validation failed: ${message}`);
}

/**
 * Backend API origin for server-side fetch and proxy rewrite.
 * Prefers API_BACKEND_URL, then NEXT_PUBLIC_API_URL, then default for local dev.
 */
export function getBackendOrigin(): string {
  const url =
    serverEnv.data?.API_BACKEND_URL ||
    env.NEXT_PUBLIC_API_URL ||
    process.env.API_BACKEND_URL ||
    process.env.NEXT_PUBLIC_API_URL;
  const base = (url && url.trim() ? url : "http://localhost:3002").replace(/\/$/, "");
  return base;
}

/** Supabase auth cookie name derived from project URL (for proxy/auth). */
export function getSupabaseAuthCookieName(): string {
  try {
    const url = env.NEXT_PUBLIC_SUPABASE_URL;
    if (!url) return "sb-auth-token";
    const hostname = new URL(url).hostname;
    const projectRef = hostname.split(".")[0] ?? "auth";
    return `sb-${projectRef}-auth-token`;
  } catch {
    return "sb-auth-token";
  }
}
