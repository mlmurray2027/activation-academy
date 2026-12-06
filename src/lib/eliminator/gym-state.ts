import { xpForChoice, xpForSpoken, newBadges, masterySnapshot, nextStreak } from "./gamification.ts";
import { applyOutcome, outcomeForChoice, outcomeForSpoken } from "./leitner.ts";
export type { GymState } from "./types.ts";
import type {
  AttemptRecord,
  Confidence,
  CustomObjection,
  FamilyCode,
  FieldEntry,
  GymState,
  Industry,
  JournalEntry,
  MasteryRecord,
  PlanId,
  Profile,
  Role,
  SpokenScore,
  TeamState,
  Trap,
} from "./types.ts";

export const EMPTY_STATE: GymState = {
  version: 1,
  profile: null,
  mastery: {},
  attempts: [],
  field: [],
  journal: [],
  custom: [],
  team: null,
  drillsOn: null,
  drillsToday: 0,
};

export function freshProfile(input: {
  displayName: string;
  industry: Industry;
  experience: Profile["experience"];
  role?: Role;
}): Profile {
  return {
    displayName: input.displayName.trim(),
    industry: input.industry,
    experience: input.experience,
    role: input.role ?? "rep",
    plan: "free",
    onboarded: true,
    baselineDone: false,
    weakest: [],
    xp: 0,
    badges: [],
    favorites: [],
    streak: 0,
    longestStreak: 0,
    lastPracticeDate: null,
  };
}

function uid(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function touchStreak(state: GymState, today: string): GymState {
  if (!state.profile) return state;
  const streak = nextStreak(
    { streak: state.profile.streak, last: state.profile.lastPracticeDate },
    today,
  );
  return {
    ...state,
    profile: {
      ...state.profile,
      streak: streak.streak,
      longestStreak: Math.max(state.profile.longestStreak, streak.streak),
      lastPracticeDate: streak.last,
    },
  };
}

function grant(
  state: GymState,
  today: string,
  extra: { spokenTotal?: number | null; practiced?: boolean },
  families: { code: FamilyCode; ids: string[] }[],
): GymState {
  if (!state.profile) return state;
  const snap = masterySnapshot(families, state.mastery);
  const certainCorrect = state.attempts.filter(
    (attempt) => attempt.correct && attempt.confidence === "certain",
  ).length;
  const earned = newBadges({
    have: state.profile.badges,
    xp: state.profile.xp,
    streak: state.profile.streak,
    baselineDone: state.profile.baselineDone,
    practicedNow: extra.practiced ?? false,
    spokenTotal: extra.spokenTotal ?? null,
    certainCorrect,
    fieldCount: state.field.length,
    journalCount: state.journal.length,
    familiesMastered: snap.familiesMastered,
  });
  if (!earned.length) return state;
  return {
    ...state,
    profile: { ...state.profile, badges: [...state.profile.badges, ...earned] },
  };
}

export function setProfile(state: GymState, profile: Profile): GymState {
  return { ...state, profile };
}

export function setPlan(state: GymState, plan: PlanId): GymState {
  if (!state.profile) return state;
  return { ...state, profile: { ...state.profile, plan } };
}

export function setRole(state: GymState, role: Role): GymState {
  if (!state.profile) return state;
  return { ...state, profile: { ...state.profile, role } };
}

export function toggleFavorite(state: GymState, objectionId: string): GymState {
  if (!state.profile) return state;
  const has = state.profile.favorites.includes(objectionId);
  const favorites = has
    ? state.profile.favorites.filter((id) => id !== objectionId)
    : [...state.profile.favorites, objectionId];
  return { ...state, profile: { ...state.profile, favorites } };
}

export function completeBaseline(
  state: GymState,
  weakest: FamilyCode[],
  families: { code: FamilyCode; ids: string[] }[],
): GymState {
  if (!state.profile) return state;
  const next: GymState = {
    ...state,
    profile: { ...state.profile, baselineDone: true, weakest: weakest.slice(0, 3) },
  };
  return grant(next, "", { practiced: false }, families);
}

export function recordChoice(
  state: GymState,
  input: {
    objectionId: string;
    family: FamilyCode;
    correct: boolean;
    confidence: Confidence;
    choiceKey: string | null;
    trap: Trap | null;
    today: string;
    families: { code: FamilyCode; ids: string[] }[];
    id?: string;
  },
): GymState {
  if (!state.profile) return state;
  const outcome = outcomeForChoice(input.correct, input.confidence);
  const current = state.mastery[input.objectionId]?.level ?? null;
  const applied = applyOutcome(current, outcome, input.today);
  const previous = state.mastery[input.objectionId];
  const mastery: MasteryRecord = {
    level: applied.level,
    due: applied.due,
    seen: (previous?.seen ?? 0) + 1,
    correct: (previous?.correct ?? 0) + (input.correct ? 1 : 0),
  };
  const attempt: AttemptRecord = {
    id: input.id ?? uid("att"),
    objectionId: input.objectionId,
    family: input.family,
    mode: "multiple_choice",
    correct: input.correct,
    confidence: input.confidence,
    choiceKey: input.choiceKey,
    trap: input.correct ? null : input.trap,
    transcript: null,
    total: null,
    at: `${input.today}T12:00:00`,
  };
  let next = touchStreak(
    {
      ...state,
      mastery: { ...state.mastery, [input.objectionId]: mastery },
      attempts: [...state.attempts, attempt],
      profile: { ...state.profile, xp: state.profile.xp + xpForChoice(input.correct, input.confidence) },
    },
    input.today,
  );
  next = grant(next, input.today, { practiced: true }, input.families);
  return next;
}

export function recordSpoken(
  state: GymState,
  input: {
    objectionId: string;
    family: FamilyCode;
    transcript: string;
    score: SpokenScore;
    today: string;
    families: { code: FamilyCode; ids: string[] }[];
    id?: string;
  },
): GymState {
  if (!state.profile) return state;
  const outcome = outcomeForSpoken(input.score.total);
  const current = state.mastery[input.objectionId]?.level ?? null;
  const applied = applyOutcome(current, outcome, input.today);
  const previous = state.mastery[input.objectionId];
  const correct = outcome !== "wrong";
  const confidence: Confidence | null = outcome === "up" ? "certain" : outcome === "stay" ? "guessing" : null;
  const mastery: MasteryRecord = {
    level: applied.level,
    due: applied.due,
    seen: (previous?.seen ?? 0) + 1,
    correct: (previous?.correct ?? 0) + (correct ? 1 : 0),
  };
  const attempt: AttemptRecord = {
    id: input.id ?? uid("att"),
    objectionId: input.objectionId,
    family: input.family,
    mode: "speak",
    correct,
    confidence,
    choiceKey: null,
    trap: null,
    transcript: input.transcript,
    total: input.score.total,
    at: `${input.today}T12:00:00`,
  };
  let next = touchStreak(
    {
      ...state,
      mastery: { ...state.mastery, [input.objectionId]: mastery },
      attempts: [...state.attempts, attempt],
      profile: { ...state.profile, xp: state.profile.xp + xpForSpoken(input.score.total) },
    },
    input.today,
  );
  next = grant(next, input.today, { practiced: true, spokenTotal: input.score.total }, input.families);
  return next;
}

export function recordLearn(
  state: GymState,
  input: { today: string; families: { code: FamilyCode; ids: string[] }[] },
): GymState {
  if (!state.profile) return state;
  let next = touchStreak(
    { ...state, profile: { ...state.profile, xp: state.profile.xp + 4 } },
    input.today,
  );
  next = grant(next, input.today, { practiced: true }, input.families);
  return next;
}

export function noteDrill(state: GymState, today: string): { state: GymState; allowed: boolean } {
  if (!state.profile) return { state, allowed: false };
  const sameDay = state.drillsOn === today;
  const count = sameDay ? state.drillsToday : 0;
  const cap = state.profile.plan === "free" ? 1 : 99;
  if (count >= cap) return { state, allowed: false };
  return {
    allowed: true,
    state: { ...state, drillsOn: today, drillsToday: count + 1 },
  };
}

export function addField(state: GymState, entry: Omit<FieldEntry, "id"> & { id?: string }, families: { code: FamilyCode; ids: string[] }[]): GymState {
  if (!state.profile) return state;
  const next: GymState = {
    ...state,
    field: [
      ...state.field,
      {
        id: entry.id ?? uid("field"),
        objectionId: entry.objectionId,
        objectionText: entry.objectionText,
        outcome: entry.outcome,
        note: entry.note,
        happenedOn: entry.happenedOn,
      },
    ],
    profile: { ...state.profile, xp: state.profile.xp + 5 },
  };
  return grant(next, entry.happenedOn, { practiced: false }, families);
}

export function addJournal(
  state: GymState,
  entry: Omit<JournalEntry, "id"> & { id?: string },
  families: { code: FamilyCode; ids: string[] }[],
): GymState {
  if (!state.profile) return state;
  const next: GymState = {
    ...state,
    journal: [...state.journal, { id: entry.id ?? uid("note"), body: entry.body, at: entry.at }],
    profile: { ...state.profile, xp: state.profile.xp + 3 },
  };
  return grant(next, entry.at.slice(0, 10), { practiced: false }, families);
}

export function addCustom(state: GymState, item: CustomObjection): GymState {
  return { ...state, custom: [...state.custom, item] };
}

export function saveTeam(state: GymState, team: TeamState): GymState {
  const members = team.members.slice(0, 9);
  return { ...state, team: { ...team, members } };
}

export function parseState(raw: string | null): GymState {
  if (!raw) return EMPTY_STATE;
  try {
    const parsed = JSON.parse(raw) as GymState;
    if (parsed.version !== 1 || !parsed.mastery || !parsed.attempts) return EMPTY_STATE;
    return { ...EMPTY_STATE, ...parsed };
  } catch {
    return EMPTY_STATE;
  }
}
