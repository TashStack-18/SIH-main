import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Readable text for data enums: HILL_STATION -> Hill station. */
export function formatLabel(value?: string | null): string {
  if (!value) return "";
  if (value === "FOOD_CULINARY") return "Food & culinary";
  if (value !== value.toUpperCase()) return value;
  const text = value.replace(/_/g, " ").toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
}
