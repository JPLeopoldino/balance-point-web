import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z
    .string()
    .url("NEXT_PUBLIC_SUPABASE_URL must be a valid URL")
    .default("https://placeholder.supabase.co"),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z
    .string()
    .min(1, "NEXT_PUBLIC_SUPABASE_ANON_KEY is required")
    .default("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.placeholder"),
  NEXT_PUBLIC_API_URL: z
    .string()
    .transform((s) => s?.trim() || undefined)
    .optional()
    .refine((s) => !s || z.string().url().safeParse(s).success, "NEXT_PUBLIC_API_URL must be a valid URL"),
});

function getProcessEnv() {
  return {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  };
}

const parsed = envSchema.safeParse(getProcessEnv());

if (!parsed.success) {
  const message = parsed.error.issues
    .map((e) => `${e.path.join(".")}: ${e.message}`)
    .join("; ");
  throw new Error(`Environment validation failed: ${message}`);
}

export const env = parsed.data;
