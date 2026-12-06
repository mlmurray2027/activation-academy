import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const data = JSON.parse(readFileSync(new URL("../objection-eliminator/data/objections.json", import.meta.url), "utf8"));

const traps = new Set([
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
]);

test("the library is 25 families and 500 objections", () => {
  assert.equal(data.families.length, 25);
  const count = data.families.reduce((sum, family) => sum + family.objections.length, 0);
  assert.equal(count, 500);
  assert.equal(data.method.name, "E.L.I.M.");
});

test("each family is 20 cards, 7/8/5, one seed, best choice first", () => {
  for (const family of data.families) {
    assert.equal(family.objections.length, 20, family.code);
    const mix = { 1: 0, 2: 0, 3: 0 };
    let seeds = 0;
    for (const item of family.objections) {
      mix[item.difficulty] += 1;
      if (item.seed) seeds += 1;
      assert.equal(item.elim_beats.length, 4, item.id);
      assert.equal(item.choices.length, 4, item.id);
      assert.equal(item.choices[0].key, "A", item.id);
      assert.equal(item.choices[0].is_best, true, item.id);
      assert.equal(item.choices[0].text, item.best_response, item.id);
      for (const choice of item.choices.slice(1)) {
        assert.equal(choice.is_best, false, item.id);
        assert.ok(traps.has(choice.trap), `${item.id} ${choice.trap}`);
        assert.ok(choice.text.length > 40, `${item.id} wrong answer is empty`);
        if (family.code !== "DIY" && family.code !== "NOI") {
          assert.ok(choice.text.length >= 120, `${item.id} wrong answer is a one-liner`);
        }
        assert.ok(choice.rationale.length > 20, item.id);
      }
    }
    assert.deepEqual(mix, { 1: 7, 2: 8, 3: 5 }, family.code);
    assert.equal(seeds, 1, family.code);
  }
});
