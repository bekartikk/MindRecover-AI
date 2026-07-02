import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}

export function calculateRecoveryScore(
  streakDays: number,
  moodAverage: number,
  habitReduction: number
) {
  return Math.max(
    0,
    Math.min(100, Math.round(streakDays * 1.2 + moodAverage * 7 + habitReduction * 0.5))
  );
}
