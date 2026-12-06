import { addDays } from "./dates.ts";
import type { Confidence } from "./types.ts";

export const INTERVALS: Record<1 | 2 | 3 | 4 | 5, number> = {
  1: 1,
  2: 2,
  3: 4,
  4: 8,
  5: 16,
};

export type Level = 1 | 2 | 3 | 4 | 5;

export type ReviewOutcome = "up" | "stay" | "wrong";

export function outcomeForChoice(correct: boolean, confidence: Confidence): ReviewOutcome {
  if (!correct) return "wrong";
  if (confidence === "certain") return "up";
  return "stay";
}

/** Spoken 8+ moves up, 5–7 stays, under 5 goes back to level 1. */
export function outcomeForSpoken(total: number): ReviewOutcome {
  if (total >= 8) return "up";
  if (total >= 5) return "stay";
  return "wrong";
}

export function applyOutcome(
  currentLevel: Level | null,
  outcome: ReviewOutcome,
  today: string,
): { level: Level; due: string } {
  const start = currentLevel ?? 1;
  let level: Level;
  if (outcome === "wrong") level = 1;
  else if (outcome === "up") level = Math.min(5, start + 1) as Level;
  else level = start;
  return { level, due: addDays(today, INTERVALS[level]) };
}
