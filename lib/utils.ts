import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge class names, de-duplicating conflicting Tailwind utilities. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "UI/UX Designers" → "ui-ux-designers", for in-page anchors. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Grid columns for a list of unknown length: three, unless it holds fewer. */
export function gridClass(count: number): string {
  if (count === 1) return "grid";
  return count === 2 ? "grid grid-2" : "grid grid-3";
}
