// src/lib/utils.ts
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Yhdistää CSS-luokat ja ratkaisee Tailwind-konfliktit.
 * Esim: cn("p-4", condition && "bg-red-500", "p-8") -> "bg-red-500 p-8"
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}