import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const billSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  amount: z.number().positive("Amount must be positive"),
  is_recurring: z.boolean(),
  frequency: z.enum(["weekly", "monthly", "yearly"]).optional(),
  due_date: z.string().optional(),
  due_day_of_month: z.number().min(1).max(31).optional(),
  category: z.string().optional(),
});

export const accountSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  debit_balance: z.number().optional(),
  credit_limit: z.number().optional(),
  credit_used: z.number().optional(),
  currency: z.string().default("USD"),
  color: z.string().optional(),
  icon: z.string().optional(),
});

export const incomeSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  amount: z.number().positive("Amount must be positive"),
  is_recurring: z.boolean(),
  frequency: z
    .enum(["weekly", "biweekly", "monthly", "yearly"])
    .optional()
    .nullable(),
  next_date: z.string().optional().nullable(),
  account_id: z.string().uuid("Invalid account"),
});

export const profileSchema = z.object({
  name: z.string().min(1, "Name is required").max(255, "Name too long"),
  email: z.string().email("Invalid email address"),
});

export const configSchema = z.object({
  language: z.string().optional(),
  theme: z.enum(["light", "dark", "system"]).optional(),
  currency: z.string().length(3).optional(),
  notification_enabled: z.boolean().optional(),
  notification_days_before: z.number().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type BillFormData = z.infer<typeof billSchema>;
export type AccountFormData = z.infer<typeof accountSchema>;
export type IncomeFormData = z.infer<typeof incomeSchema>;
export type ProfileFormData = z.infer<typeof profileSchema>;
export type ConfigFormData = z.infer<typeof configSchema>;
