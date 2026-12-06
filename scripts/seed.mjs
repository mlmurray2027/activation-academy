import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const compiled = spawnSync(process.execPath, ["scripts/compile-objections.mjs", "--strict"], {
  cwd: root,
  stdio: "inherit",
});
if (compiled.status !== 0) process.exit(compiled.status ?? 1);

const file = join(root, "objection-eliminator/data/objections.json");
const data = JSON.parse(readFileSync(file, "utf8"));
if (data.families.length !== 25) {
  console.error(`Expected 25 families, found ${data.families.length}`);
  process.exit(1);
}
const objectionCount = data.families.reduce((sum, family) => sum + family.objections.length, 0);
if (objectionCount !== 500) {
  console.error(`Expected 500 objections, found ${objectionCount}`);
  process.exit(1);
}
for (const family of data.families) {
  if (family.objections[0]?.choices?.[0]?.is_best !== true) {
    console.error(`${family.code}: best choice must be first`);
    process.exit(1);
  }
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.log("Validated 25 families and 500 objections. Supabase service role is not set, so the upsert was skipped.");
  process.exit(0);
}

const { createClient } = await import("@supabase/supabase-js");
const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

const familyRows = data.families.map((family) => ({
  code: family.code,
  name: family.name,
  root_cause: family.root_cause,
  what_the_buyer_needs: family.what_the_buyer_needs,
  elim_empathize: family.elim_playbook.empathize,
  elim_locate: family.elim_playbook.locate,
  elim_illuminate: family.elim_playbook.illuminate,
  elim_move_forward: family.elim_playbook.move_forward,
  coach_tip: family.coach_tip,
  avoid: family.avoid,
  sort: family.sort,
}));

const objectionRows = [];
const choiceRows = [];
for (const family of data.families) {
  for (const item of family.objections) {
    objectionRows.push({
      id: item.id,
      family_code: family.code,
      objection: item.objection,
      hidden_concern: item.hidden_concern,
      best_response: item.best_response,
      follow_up_question: item.follow_up_question,
      difficulty: item.difficulty,
      industries: item.industries,
      elim_beats: item.elim_beats,
      coach_tip: item.coach_tip ?? "",
      is_custom: false,
    });
    for (const choice of item.choices) {
      choiceRows.push({
        id: `${item.id}-${choice.key}`,
        objection_id: item.id,
        key: choice.key,
        text: choice.text,
        is_best: choice.is_best,
        trap: choice.trap,
        rationale: choice.rationale,
      });
    }
  }
}

async function upsert(table, rows) {
  const size = 100;
  for (let i = 0; i < rows.length; i += size) {
    const chunk = rows.slice(i, i + size);
    const { error } = await supabase.from(table).upsert(chunk);
    if (error) {
      console.error(`Upsert ${table} failed: ${error.message}`);
      process.exit(1);
    }
  }
}

await upsert("families", familyRows);
await upsert("objections", objectionRows);
await upsert("choices", choiceRows);
console.log(`Upserted ${familyRows.length} families, ${objectionRows.length} objections, ${choiceRows.length} choices.`);
