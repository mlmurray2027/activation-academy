import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FAMILY_META, INDUSTRIES, TRAPS } from "./family-meta.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "objection-eliminator/data/source/families");
const out = join(root, "objection-eliminator/data/objections.json");
const strict = process.argv.includes("--strict");

const method = {
  name: "E.L.I.M.",
  tagline: "Rehearse the answer before you need it.",
  positioning:
    "The objection gym for relationship sellers. Five minutes a day, honest answers, more yeses.",
  steps: [
    { letter: "E", name: "Empathize", line: "Acknowledge the concern without arguing or caving." },
    { letter: "L", name: "Locate", line: "Ask what is really behind it." },
    { letter: "I", name: "Illuminate", line: "Offer a reframe tied to the buyer's own goal." },
    {
      letter: "M",
      name: "Move forward",
      line: "Confirm and offer one clear, low-pressure next step. No is an acceptable answer.",
    },
  ],
};

const files = new Map(
  readdirSync(dir)
    .filter((name) => name.endsWith(".json"))
    .map((name) => [name.replace(/\.json$/, ""), name]),
);

const problems = [];
const families = [];

for (const [index, [code, name, rootCause]] of FAMILY_META.entries()) {
  const file = files.get(code);
  if (!file) {
    problems.push(`${code}: missing source file`);
    continue;
  }
  const source = JSON.parse(readFileSync(join(dir, file), "utf8"));
  const block = source.family;
  if (!block?.what_the_buyer_needs || !block.elim_playbook || !block.coach_tip || !Array.isArray(block.avoid)) {
    problems.push(`${code}: family block is incomplete`);
    continue;
  }
  const objections = source.objections ?? [];
  if (objections.length !== 20) problems.push(`${code}: expected 20 objections, found ${objections.length}`);
  const difficulties = { 1: 0, 2: 0, 3: 0 };
  const compiled = objections.map((item, itemIndex) => {
    const id = `${code}-${String(itemIndex + 1).padStart(2, "0")}`;
    difficulties[item.difficulty] = (difficulties[item.difficulty] ?? 0) + 1;
    if (![1, 2, 3].includes(item.difficulty)) problems.push(`${id}: difficulty must be 1, 2, or 3`);
    if (!Array.isArray(item.industries) || item.industries.length === 0) problems.push(`${id}: industries required`);
    for (const industry of item.industries ?? []) {
      if (!INDUSTRIES.has(industry)) problems.push(`${id}: unknown industry ${industry}`);
    }
    if (!Array.isArray(item.elim_beats) || item.elim_beats.length !== 4) problems.push(`${id}: need 4 elim beats`);
    if (!item.best_response || !item.hidden_concern || !item.follow_up_question || !item.best_rationale) {
      problems.push(`${id}: missing response fields`);
    }
    const wrong = item.wrong ?? [];
    if (wrong.length !== 3) problems.push(`${id}: expected 3 wrong answers, found ${wrong.length}`);
    for (const choice of wrong) {
      if (!TRAPS.has(choice.trap)) problems.push(`${id}: unknown trap ${choice.trap}`);
      if (!choice.text || !choice.rationale) problems.push(`${id}: a wrong answer is missing text`);
    }
    const keys = ["B", "C", "D"];
    return {
      id,
      objection: item.objection,
      hidden_concern: item.hidden_concern,
      difficulty: item.difficulty,
      industries: item.industries,
      best_response: item.best_response,
      follow_up_question: item.follow_up_question,
      elim_beats: item.elim_beats,
      coach_tip: item.coach_tip ?? "",
      seed: Boolean(item.seed),
      choices: [
        { key: "A", text: item.best_response, is_best: true, trap: null, rationale: item.best_rationale },
        ...wrong.map((choice, choiceIndex) => ({
          key: keys[choiceIndex],
          text: choice.text,
          is_best: false,
          trap: choice.trap,
          rationale: choice.rationale,
        })),
      ],
    };
  });
  if (difficulties[1] !== 7 || difficulties[2] !== 8 || difficulties[3] !== 5) {
    problems.push(`${code}: difficulty mix is ${difficulties[1]}/${difficulties[2]}/${difficulties[3]}, expected 7/8/5`);
  }
  families.push({
    code,
    name,
    root_cause: rootCause,
    what_the_buyer_needs: block.what_the_buyer_needs,
    elim_playbook: block.elim_playbook,
    coach_tip: block.coach_tip,
    avoid: block.avoid,
    sort: index + 1,
    objections: compiled,
  });
}

const known = new Set(FAMILY_META.map(([code]) => code));
for (const code of files.keys()) {
  if (!known.has(code)) problems.push(`${code}: file is not one of the 25 families`);
}

if (problems.length && (strict || families.length === 0)) {
  console.error(problems.join("\n"));
  process.exit(1);
}
if (problems.length) console.warn(problems.join("\n"));

const payload = { method, families };
writeFileSync(out, `${JSON.stringify(payload, null, 2)}\n`);
const count = families.reduce((sum, family) => sum + family.objections.length, 0);
console.log(`Wrote ${families.length} families, ${count} objections → ${out}`);
