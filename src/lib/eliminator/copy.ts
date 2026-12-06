import type { Confidence, Difficulty, Experience, Industry, PlanId, Trap } from "./types.ts";

export const METHOD = [
  {
    letter: "E",
    name: "Empathize",
    line: "Acknowledge the concern without arguing or caving.",
  },
  {
    letter: "L",
    name: "Locate",
    line: "Ask what is really behind it.",
  },
  {
    letter: "I",
    name: "Illuminate",
    line: "Reframe the choice around the buyer's own goal.",
  },
  {
    letter: "M",
    name: "Move forward",
    line: "Offer one clear, low-pressure next step. No is an acceptable answer.",
  },
] as const;

export const POSITIONING =
  "The objection gym for relationship sellers. Five minutes a day, honest answers, more yeses.";

export const TAGLINE = "Rehearse the answer before you need it.";

export const OWNER = "No Time To Waste LLC";

export const OWNER_PLACE = "Troy, Michigan";

export const TRAP_LABEL: Record<Trap, string> = {
  argues: "Argues",
  defensive: "Defensive",
  discounts: "Discounts too soon",
  pressure: "Pressure",
  ignores: "Ignores the concern",
  over_explains: "Over-explains",
  accepts_stall: "Accepts the stall",
  guilt_shame: "Guilt or shame",
  overpromises: "Overpromises",
  generic: "Generic, no question",
  incomplete: "Good but incomplete",
};

export const INDUSTRY_LABEL: Record<Industry, string> = {
  travel: "Travel",
  insurance: "Insurance",
  home: "Home services",
  network: "Network marketing",
  realestate: "Real estate",
  auto: "Auto",
  general: "General",
};

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  1: "Easy",
  2: "Medium",
  3: "Hard",
};

export const EXPERIENCE_LABEL: Record<Experience, string> = {
  new: "New to selling",
  "1-3": "1–3 years",
  "3+": "3 or more years",
};

export const CONFIDENCE_LABEL: Record<Confidence, string> = {
  guessing: "Guessing",
  fairly_sure: "Fairly sure",
  certain: "Certain",
};

export const PLAN_LABEL: Record<PlanId, string> = {
  free: "Free",
  pro: "Pro",
  team: "Team",
};

export const PRICES = {
  proMonthly: "$12.99 / month",
  proYearly: "$99 / year",
  team: "$15–20 per seat / month",
};

export const DEFAULT_FREE_FAMILIES = ["PRC", "THK", "NOI"] as const;

export const BASELINE_FAMILIES = [
  "PRC",
  "BUD",
  "VAL",
  "THK",
  "NOI",
  "SPS",
  "TRU",
  "DIY",
  "BAD",
  "CAP",
] as const;

export const STREAK_MILESTONES = [3, 7, 14, 21, 30, 60, 100] as const;

export const BADGE_COPY: Record<string, { name: string; detail: string }> = {
  "showed-up": { name: "Showed up", detail: "You finished a round of practice." },
  baseline: { name: "Baseline set", detail: "You named the three families to train first." },
  "streak-3": { name: "Three-day streak", detail: "Three days in a row." },
  "streak-7": { name: "Week streak", detail: "Seven days in a row." },
  "streak-14": { name: "Two-week streak", detail: "Fourteen days in a row." },
  "streak-21": { name: "Three-week streak", detail: "Twenty-one days in a row." },
  "streak-30": { name: "Month streak", detail: "Thirty days in a row." },
  "streak-60": { name: "Two-month streak", detail: "Sixty days in a row." },
  "streak-100": { name: "Hundred-day streak", detail: "One hundred days in a row." },
  "clear-voice": { name: "Clear voice", detail: "A spoken answer scored 8 or higher." },
  "family-master": { name: "Family mastered", detail: "Every card in a family reached level 5." },
  "field-notes": { name: "Field notes", detail: "Five real conversations logged." },
  diary: { name: "Success diary", detail: "Three diary entries." },
  century: { name: "Century", detail: "100 XP." },
  regular: { name: "Gym regular", detail: "500 XP." },
  honest: { name: "Honest reps", detail: "Ten answers you marked Certain and got right." },
};
