export const FAMILY_CODES = [
  "PRC",
  "BUD",
  "VAL",
  "PAY",
  "URG",
  "TIM",
  "THK",
  "BSY",
  "NOI",
  "INF",
  "SPS",
  "AUT",
  "TRU",
  "SKP",
  "PRF",
  "NED",
  "SQO",
  "CMP",
  "DIY",
  "FEA",
  "BAD",
  "RSK",
  "CPX",
  "FIT",
  "CAP",
] as const;

export type FamilyCode = (typeof FAMILY_CODES)[number];

export const INDUSTRIES = [
  "travel",
  "insurance",
  "home",
  "network",
  "realestate",
  "auto",
  "general",
] as const;

export type Industry = (typeof INDUSTRIES)[number];

export const TRAPS = [
  "argues",
  "defensive",
  "discounts",
  "pressure",
  "ignores",
  "over_explains",
  "accepts_stall",
  "guilt_shame",
  "overpromises",
  "generic",
  "incomplete",
] as const;

export type Trap = (typeof TRAPS)[number];

export type Difficulty = 1 | 2 | 3;

export type Confidence = "guessing" | "fairly_sure" | "certain";

export type PlanId = "free" | "pro" | "team";

export type Experience = "new" | "1-3" | "3+";

export type Role = "rep" | "leader";

export type PracticeMode = "learn" | "multiple_choice" | "speak" | "roleplay";

export type Choice = {
  key: "A" | "B" | "C" | "D";
  text: string;
  isBest: boolean;
  trap: Trap | null;
  rationale: string;
};

export type Objection = {
  id: string;
  family: FamilyCode;
  objection: string;
  hiddenConcern: string;
  bestResponse: string;
  followUpQuestion: string;
  difficulty: Difficulty;
  industries: string[];
  elimBeats: [string, string, string, string];
  coachTip: string;
  choices: Choice[];
  seed?: boolean;
};

export type Family = {
  code: FamilyCode;
  name: string;
  rootCause: string;
  whatTheBuyerNeeds: string;
  elim: {
    empathize: string;
    locate: string;
    illuminate: string;
    moveForward: string;
  };
  coachTip: string;
  avoid: string[];
  objections: Objection[];
};

export type Catalog = {
  families: Family[];
  byId: Record<string, Objection>;
  summaries: ObjectionSummary[];
};

export type ObjectionSummary = {
  id: string;
  family: FamilyCode;
  familyName: string;
  objection: string;
  difficulty: Difficulty;
  industries: string[];
};

export type FamilySummary = {
  code: FamilyCode;
  name: string;
  rootCause: string;
  whatTheBuyerNeeds: string;
  elim: Family["elim"];
  coachTip: string;
  avoid: string[];
  objectionIds: string[];
};

export type SpokenScore = {
  empathize: number;
  locate: number;
  illuminate: number;
  move_forward: number;
  clarity: number;
  total: number;
  strengths: string[];
  improve: string[];
  better_version: string;
};

export type MasteryRecord = {
  level: 1 | 2 | 3 | 4 | 5;
  due: string;
  seen: number;
  correct: number;
};

export type AttemptRecord = {
  id: string;
  objectionId: string;
  family: FamilyCode;
  mode: PracticeMode;
  correct: boolean | null;
  confidence: Confidence | null;
  choiceKey: string | null;
  trap: Trap | null;
  transcript: string | null;
  total: number | null;
  at: string;
};

export type FieldEntry = {
  id: string;
  objectionId: string | null;
  objectionText: string;
  outcome: "closed" | "follow-up" | "lost";
  note: string;
  happenedOn: string;
};

export type JournalEntry = {
  id: string;
  body: string;
  at: string;
};

export type CustomObjection = {
  id: string;
  family: FamilyCode;
  objection: string;
  hiddenConcern: string;
  bestResponse: string;
  followUpQuestion: string;
  company: boolean;
  wrongs: { trap: Trap; text: string; rationale: string }[];
};

export type TeamMember = {
  id: string;
  name: string;
  xp: number;
  sample: boolean;
};

export type TeamState = {
  name: string;
  inviteCode: string;
  playlist: FamilyCode[];
  members: TeamMember[];
};

export type Profile = {
  displayName: string;
  industry: Industry;
  experience: Experience;
  role: Role;
  plan: PlanId;
  onboarded: boolean;
  baselineDone: boolean;
  weakest: FamilyCode[];
  xp: number;
  badges: string[];
  favorites: string[];
  streak: number;
  longestStreak: number;
  lastPracticeDate: string | null;
};

export type QuizSession = {
  kind: "baseline" | "drill" | "practice";
  ids: string[];
  speakIds: string[];
};

export type GymState = {
  version: 1;
  profile: Profile | null;
  mastery: Record<string, MasteryRecord>;
  attempts: AttemptRecord[];
  field: FieldEntry[];
  journal: JournalEntry[];
  custom: CustomObjection[];
  team: TeamState | null;
  drillsOn: string | null;
  drillsToday: number;
};
