import { type ClassValue, clsx } from "clsx";

// Removed tailwind-merge as we are using standard CSS
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
