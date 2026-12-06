import { BADGE_COPY, STREAK_MILESTONES } from "./copy.ts";
import { addDays } from "./dates.ts";
import type { AttemptRecord, Confidence, FamilyCode, MasteryRecord } from "./types.ts";

export function nextStreak(
  prev: { streak: number; last: string | null },
  today: string,
): { streak: number; last: string; extended: boolean } {
  if (prev.last === today) return { streak: Math.max(prev.streak, 1), last: today, extended: false };
  if (prev.last && addDays(prev.last, 1) === today) {
    return { streak: prev.streak + 1, last: today, extended: true };
  }
  return { streak: 1, last: today, extended: true };
}

export function xpForChoice(correct: boolean, confidence: Confidence): number {
  if (!correct) return 2;
  if (confidence === "certain") return 15;
  if (confidence === "fairly_sure") return 10;
  return 6;
}

export function xpForSpoken(total: number): number {
  return total + (total >= 8 ? 2 : 0);
}

export function warriorTitle(input: {
  practiced: number;
  averageLevel: number;
  familiesMastered: number;
  familyCount: number;
}): string {
  if (input.familyCount > 0 && input.familiesMastered >= input.familyCount) return "Objection warrior";
  if (input.familiesMastered >= 3) return "Veteran";
  if (input.familiesMastered >= 1 || input.averageLevel >= 4) return "Floor warrior";
  if (input.practiced === 0) return "New voice";
  if (input.averageLevel >= 3) return "Steady hand";
  if (input.averageLevel >= 2) return "Sparring";
  return "Warm-up";
}

export function masterySnapshot(
  familyIds: { code: FamilyCode; ids: string[] }[],
  mastery: Record<string, MasteryRecord | undefined>,
): {
  practiced: number;
  averageLevel: number;
  familiesMastered: number;
  familyCount: number;
  byFamily: { code: FamilyCode; ratio: number; mastered: boolean }[];
} {
  let practiced = 0;
  let levelSum = 0;
  let familiesMastered = 0;
  const byFamily = familyIds.map((family) => {
    let sum = 0;
    let seen = 0;
    for (const id of family.ids) {
      const level = mastery[id]?.level ?? 0;
      sum += level;
      if (level > 0) {
        seen += 1;
        practiced += 1;
        levelSum += level;
      }
    }
    const mastered = family.ids.length > 0 && family.ids.every((id) => mastery[id]?.level === 5);
    if (mastered) familiesMastered += 1;
    return {
      code: family.code,
      ratio: family.ids.length ? sum / (family.ids.length * 5) : 0,
      mastered,
    };
  });
  return {
    practiced,
    averageLevel: practiced ? levelSum / practiced : 0,
    familiesMastered,
    familyCount: familyIds.length,
    byFamily,
  };
}

export function newBadges(input: {
  have: string[];
  xp: number;
  streak: number;
  baselineDone: boolean;
  practicedNow: boolean;
  spokenTotal: number | null;
  certainCorrect: number;
  fieldCount: number;
  journalCount: number;
  familiesMastered: number;
}): string[] {
  const have = new Set(input.have);
  const earned: string[] = [];
  const grant = (id: string, when: boolean) => {
    if (!when || have.has(id) || !BADGE_COPY[id]) return;
    earned.push(id);
  };
  grant("showed-up", input.practicedNow);
  grant("baseline", input.baselineDone);
  for (const day of STREAK_MILESTONES) grant(`streak-${day}`, input.streak >= day);
  grant("clear-voice", (input.spokenTotal ?? 0) >= 8);
  grant("family-master", input.familiesMastered >= 1);
  grant("field-notes", input.fieldCount >= 5);
  grant("diary", input.journalCount >= 3);
  grant("century", input.xp >= 100);
  grant("regular", input.xp >= 500);
  grant("honest", input.certainCorrect >= 10);
  return earned;
}

export function habitCounts(attempts: Pick<AttemptRecord, "correct" | "trap">[]): { trap: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const attempt of attempts) {
    if (attempt.correct !== false || !attempt.trap) continue;
    counts.set(attempt.trap, (counts.get(attempt.trap) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([trap, count]) => ({ trap, count }))
    .sort((a, b) => b.count - a.count || a.trap.localeCompare(b.trap));
}

export function accuracyWindow(
  attempts: Pick<AttemptRecord, "at" | "correct" | "mode">[],
  today: string,
  days = 30,
): { date: string; correct: number; total: number }[] {
  const dates: string[] = [];
  for (let i = days - 1; i >= 0; i -= 1) dates.push(addDays(today, -i));
  const rows = new Map(dates.map((date) => [date, { date, correct: 0, total: 0 }]));
  for (const attempt of attempts) {
    if (attempt.correct === null) continue;
    if (attempt.mode !== "multiple_choice" && attempt.mode !== "speak") continue;
    const date = attempt.at.slice(0, 10);
    const row = rows.get(date);
    if (!row) continue;
    row.total += 1;
    if (attempt.correct) row.correct += 1;
  }
  return dates.map((date) => rows.get(date)!);
}

export function closingRatio(entries: { outcome: string; happenedOn: string }[]): {
  total: number;
  closed: number;
  ratio: number;
  earlier: number | null;
  later: number | null;
} {
  const total = entries.length;
  const closed = entries.filter((entry) => entry.outcome === "closed").length;
  const ratio = total ? closed / total : 0;
  if (total < 4) return { total, closed, ratio, earlier: null, later: null };
  const ordered = entries.slice().sort((a, b) => a.happenedOn.localeCompare(b.happenedOn));
  const mid = Math.floor(ordered.length / 2);
  const rate = (slice: { outcome: string }[]) =>
    slice.length ? slice.filter((entry) => entry.outcome === "closed").length / slice.length : 0;
  return { total, closed, ratio, earlier: rate(ordered.slice(0, mid)), later: rate(ordered.slice(mid)) };
}

export function weakestObjections(
  items: { id: string; family: FamilyCode; objection: string }[],
  mastery: Record<string, MasteryRecord | undefined>,
  limit = 5,
): { id: string; family: FamilyCode; objection: string; level: number }[] {
  return items
    .map((item) => ({
      ...item,
      level: mastery[item.id]?.level ?? 0,
      seen: mastery[item.id]?.seen ?? 0,
    }))
    .filter((item) => item.seen > 0 && item.level < 5)
    .sort((a, b) => a.level - b.level || b.seen - a.seen || a.id.localeCompare(b.id))
    .slice(0, limit);
}
