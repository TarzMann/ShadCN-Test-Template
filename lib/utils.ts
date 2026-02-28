import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * DESIGNER: Use this helper to merge Tailwind classes safely.
 * Override component styles by passing extra classes, e.g. cn(buttonVariants(), "rounded-full")
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
