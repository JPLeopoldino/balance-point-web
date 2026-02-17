import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Convert a date input value (YYYY-MM-DD from type="date") to ISO 8601 datetime string for the API.
 * Backend expects z.string().datetime() (e.g. "2024-01-15T00:00:00.000Z").
 */
export function dateToISOString(value: string | undefined | null): string | undefined {
  if (!value || typeof value !== "string") return undefined
  const d = new Date(value + "T00:00:00.000Z")
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString()
}

/**
 * Convert a date from the API (ISO datetime string) to YYYY-MM-DD for type="date" inputs.
 */
export function backendDateToInputValue(value: string | null | undefined): string {
  if (value == null || value === "") return ""
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10)
}
