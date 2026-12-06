import { readFileSync } from "node:fs";
import { join } from "node:path";
import { FAMILY_CODES, TRAPS, type Catalog, type Choice, type Difficulty, type Family, type FamilyCode, type Objection, type Trap } from "./types.ts";

type RawChoice = {
  key: "A" | "B" | "C" | "D";
  text: string;
  is_best: boolean;
  trap?: string | null;
  rationale: string;
};

type RawObjection = {
  id: string;
  objection: string;
  hidden_concern: string;
  difficulty: number;
  industries: string[];
  best_response: string;
  follow_up_question: string;
  elim_beats?: string[];
  coach_tip?: string;
  seed?: boolean;
  choices: RawChoice[];
};

type RawFamily = {
  code: string;
  name: string;
  root_cause: string;
  what_the_buyer_needs: string;
  elim_playbook: {
    empathize: string;
    locate: string;
    illuminate: string;
    move_forward: string;
  };
  coach_tip: string;
  avoid: string[];
  objections: RawObjection[];
};

type RawFile = {
  families: RawFamily[];
};

function isTrap(value: string | null | undefined): value is Trap {
  return !!value && (TRAPS as readonly string[]).includes(value);
}

function toObjection(family: FamilyCode, rawItem: RawObjection): Objection {
  const choices: Choice[] = rawItem.choices.map((choice) => ({
    key: choice.key,
    text: choice.text,
    isBest: choice.is_best,
    trap: choice.is_best ? null : isTrap(choice.trap) ? choice.trap : "generic",
    rationale: choice.rationale,
  }));
  const beats = (rawItem.elim_beats ?? []).slice(0, 4);
  while (beats.length < 4) beats.push("");
  return {
    id: rawItem.id,
    family,
    objection: rawItem.objection,
    hiddenConcern: rawItem.hidden_concern,
    bestResponse: rawItem.best_response,
    followUpQuestion: rawItem.follow_up_question,
    difficulty: rawItem.difficulty as Difficulty,
    industries: rawItem.industries,
    elimBeats: [beats[0] ?? "", beats[1] ?? "", beats[2] ?? "", beats[3] ?? ""],
    coachTip: rawItem.coach_tip ?? "",
    choices,
    seed: rawItem.seed,
  };
}

function build(file: RawFile): Catalog {
  const families: Family[] = [];
  const byId: Record<string, Objection> = {};
  for (const family of file.families) {
    if (!(FAMILY_CODES as readonly string[]).includes(family.code)) continue;
    const code = family.code as FamilyCode;
    const objections = family.objections.map((item) => toObjection(code, item));
    for (const item of objections) byId[item.id] = item;
    families.push({
      code,
      name: family.name,
      rootCause: family.root_cause,
      whatTheBuyerNeeds: family.what_the_buyer_needs,
      elim: {
        empathize: family.elim_playbook.empathize,
        locate: family.elim_playbook.locate,
        illuminate: family.elim_playbook.illuminate,
        moveForward: family.elim_playbook.move_forward,
      },
      coachTip: family.coach_tip,
      avoid: family.avoid,
      objections,
    });
  }
  const summaries = families.flatMap((family) =>
    family.objections.map((item) => ({
      id: item.id,
      family: family.code,
      familyName: family.name,
      objection: item.objection,
      difficulty: item.difficulty,
      industries: item.industries,
    })),
  );
  return { families, byId, summaries };
}

let cached: Catalog | null = null;

export function getCatalog(): Catalog {
  if (cached && process.env.NODE_ENV === "production") return cached;
  const file = join(process.cwd(), "objection-eliminator/data/objections.json");
  cached = build(JSON.parse(readFileSync(file, "utf8")) as RawFile);
  return cached;
}

export function familyGroups(catalog: Catalog): { code: FamilyCode; ids: string[] }[] {
  return catalog.families.map((family) => ({
    code: family.code,
    ids: family.objections.map((item) => item.id),
  }));
}
