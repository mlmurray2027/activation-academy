import type { FamilyCode } from "./types.ts";

export type DrillCandidate = {
  id: string;
  family: FamilyCode;
};

export type DrillCard = {
  id: string;
  family: FamilyCode;
  mode: "multiple_choice" | "speak";
};

/**
 * Up to `limit` due cards, round-robin so the weakest families lead
 * and one family does not fill the whole drill.
 */
export function buildDrill(input: {
  items: DrillCandidate[];
  mastery: Record<string, { level: number; due: string } | undefined>;
  weakest: FamilyCode[];
  today: string;
  limit: number;
  allowSpeak: boolean;
  preferFamilies?: FamilyCode[];
}): DrillCard[] {
  const due = input.items.filter((item) => {
    const row = input.mastery[item.id];
    return !row || row.due <= input.today;
  });
  const buckets = new Map<FamilyCode, DrillCandidate[]>();
  const sorted = due.slice().sort((a, b) => {
    const la = input.mastery[a.id]?.level ?? 0;
    const lb = input.mastery[b.id]?.level ?? 0;
    if (la !== lb) return la - lb;
    return a.id.localeCompare(b.id);
  });
  for (const item of sorted) {
    const list = buckets.get(item.family) ?? [];
    list.push(item);
    buckets.set(item.family, list);
  }
  const seen = new Set<FamilyCode>();
  const order: FamilyCode[] = [];
  const push = (code: FamilyCode) => {
    if (seen.has(code) || !buckets.has(code)) return;
    seen.add(code);
    order.push(code);
  };
  for (const code of input.preferFamilies ?? []) push(code);
  for (const code of input.weakest) push(code);
  for (const code of [...buckets.keys()].sort()) push(code);

  const picked: DrillCandidate[] = [];
  let progressed = true;
  while (picked.length < input.limit && progressed) {
    progressed = false;
    for (const code of order) {
      const list = buckets.get(code);
      if (!list?.length) continue;
      const next = list.shift();
      if (!next) continue;
      picked.push(next);
      progressed = true;
      if (picked.length >= input.limit) break;
    }
  }

  return picked.map((item, index) => ({
    id: item.id,
    family: item.family,
    mode: input.allowSpeak && index % 2 === 1 ? "speak" : "multiple_choice",
  }));
}

/** A practice round fills past the due list so there is always something to rehearse. */
export function buildPractice(input: Parameters<typeof buildDrill>[0]): DrillCard[] {
  const due = buildDrill(input);
  if (due.length >= input.limit) return due;
  const used = new Set(due.map((card) => card.id));
  const rest = input.items
    .filter((item) => !used.has(item.id))
    .sort((a, b) => {
      const la = input.mastery[a.id]?.level ?? 0;
      const lb = input.mastery[b.id]?.level ?? 0;
      if (la !== lb) return la - lb;
      return a.id.localeCompare(b.id);
    });
  const cards = due.slice();
  for (const item of rest) {
    if (cards.length >= input.limit) break;
    cards.push({
      id: item.id,
      family: item.family,
      mode: input.allowSpeak && cards.length % 2 === 1 ? "speak" : "multiple_choice",
    });
  }
  return cards;
}

export function baselinePick(
  items: { id: string; family: FamilyCode; difficulty: number }[],
  families: readonly FamilyCode[],
): string[] {
  const ids: string[] = [];
  for (const code of families) {
    const pool = items.filter((item) => item.family === code && item.difficulty <= 2);
    const pick = pool[0] ?? items.find((item) => item.family === code);
    if (pick) ids.push(pick.id);
  }
  return ids;
}
