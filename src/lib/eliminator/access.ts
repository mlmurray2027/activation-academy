import { BASELINE_FAMILIES, DEFAULT_FREE_FAMILIES } from "./copy.ts";
import type { Confidence, FamilyCode, PlanId } from "./types.ts";

export function drillItemLimit(plan: PlanId): number {
  return plan === "free" ? 4 : 8;
}

export function drillsPerDay(plan: PlanId): number {
  return plan === "free" ? 1 : 99;
}

export function canSpeak(plan: PlanId): boolean {
  return plan !== "free";
}

export function canUseFieldLog(plan: PlanId): boolean {
  return plan !== "free";
}

export function canUseTeam(plan: PlanId): boolean {
  return plan === "team";
}

export function unlockedFamilies(profile: {
  plan: PlanId;
  baselineDone: boolean;
  weakest: FamilyCode[];
} | null): FamilyCode[] | null {
  if (!profile) return [...DEFAULT_FREE_FAMILIES];
  if (profile.plan !== "free") return null;
  if (profile.baselineDone && profile.weakest.length >= 3) {
    return profile.weakest.slice(0, 3);
  }
  return [...DEFAULT_FREE_FAMILIES];
}

/** `null` means every family. Missing cookie matches a signed-out free preview. */
export function familiesFromCookie(value: string | undefined): FamilyCode[] | null {
  if (value === "all") return null;
  if (!value) return [...DEFAULT_FREE_FAMILIES];
  return value.split(",").filter(Boolean) as FamilyCode[];
}

export function familyUnlocked(code: FamilyCode, unlocked: FamilyCode[] | null): boolean {
  if (!unlocked) return true;
  return unlocked.includes(code);
}

export type BaselineResult = {
  family: FamilyCode;
  correct: boolean;
  confidence: Confidence;
};

export function weakestFromBaseline(results: BaselineResult[]): FamilyCode[] {
  const scores = new Map<FamilyCode, number>();
  for (const row of results) {
    let add = 0;
    if (!row.correct) add = 3;
    else if (row.confidence === "guessing") add = 2;
    else if (row.confidence === "fairly_sure") add = 1;
    scores.set(row.family, (scores.get(row.family) ?? 0) + add);
  }
  const ranked = [...scores.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const picked: FamilyCode[] = [];
  for (const [code, score] of ranked) {
    if (score <= 0) continue;
    picked.push(code);
    if (picked.length === 3) break;
  }
  for (const code of BASELINE_FAMILIES) {
    if (picked.length >= 3) break;
    if (!picked.includes(code)) picked.push(code);
  }
  for (const code of DEFAULT_FREE_FAMILIES) {
    if (picked.length >= 3) break;
    if (!picked.includes(code)) picked.push(code);
  }
  return picked.slice(0, 3);
}
