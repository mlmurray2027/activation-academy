import assert from "node:assert/strict";
import test from "node:test";
import { drillsPerDay, unlockedFamilies, weakestFromBaseline } from "../src/lib/eliminator/access.ts";
import { BASELINE_FAMILIES } from "../src/lib/eliminator/copy.ts";
import { baselinePick, buildDrill } from "../src/lib/eliminator/drill.ts";
import { addDays } from "../src/lib/eliminator/dates.ts";
import { closingRatio, habitCounts, warriorTitle, xpForChoice } from "../src/lib/eliminator/gamification.ts";
import { freshProfile, noteDrill, recordChoice, recordSpoken } from "../src/lib/eliminator/gym-state.ts";
import { applyOutcome, outcomeForSpoken } from "../src/lib/eliminator/leitner.ts";
import { scoreSpoken } from "../src/lib/eliminator/score.ts";
import { shuffle } from "../src/lib/eliminator/shuffle.ts";

const families = [
  { code: "PRC" as const, ids: ["PRC-01"] },
  { code: "THK" as const, ids: ["THK-01"] },
];

test("baseline takes one card from each of ten families, preferring easy or medium", () => {
  const items = BASELINE_FAMILIES.flatMap((family) => [
    { id: `${family}-01`, family, difficulty: 1 },
    { id: `${family}-20`, family, difficulty: 3 },
  ]);
  assert.equal(BASELINE_FAMILIES.length, 10);
  assert.deepEqual(baselinePick(items, BASELINE_FAMILIES), BASELINE_FAMILIES.map((family) => `${family}-01`));
});

test("shuffle keeps every choice and does not leave the best answer first for every seed", () => {
  const items = [{ key: "A" }, { key: "B" }, { key: "C" }, { key: "D" }];
  let bestNotFirst = 0;
  for (let n = 0; n < 30; n += 1) {
    const order = shuffle(items, `PRC-01-${n}`).map((item) => item.key);
    assert.deepEqual(order.slice().sort(), ["A", "B", "C", "D"]);
    if (order[0] !== "A") bestNotFirst += 1;
    assert.deepEqual(shuffle(items, `PRC-01-${n}`).map((item) => item.key), order);
  }
  assert.ok(bestNotFirst > 0);
});

test("leitner intervals and confidence rules", () => {
  assert.deepEqual(applyOutcome(null, "up", "2026-01-01"), { level: 2, due: "2026-01-03" });
  assert.deepEqual(applyOutcome(2, "stay", "2026-01-01"), { level: 2, due: "2026-01-03" });
  assert.deepEqual(applyOutcome(4, "wrong", "2026-01-01"), { level: 1, due: "2026-01-02" });
  assert.equal(applyOutcome(5, "up", "2026-01-01").level, 5);
  assert.equal(applyOutcome(5, "up", "2026-01-01").due, addDays("2026-01-01", 16));
  assert.equal(outcomeForSpoken(8), "up");
  assert.equal(outcomeForSpoken(7), "stay");
  assert.equal(outcomeForSpoken(5), "stay");
  assert.equal(outcomeForSpoken(4), "wrong");
});

test("a certain correct answer levels up and a guess stays", () => {
  let state = { version: 1 as const, profile: freshProfile({ displayName: "Ada", industry: "travel", experience: "new" }), mastery: {}, attempts: [], field: [], journal: [], custom: [], team: null, drillsOn: null, drillsToday: 0 };
  state = recordChoice(state, {
    objectionId: "PRC-01",
    family: "PRC",
    correct: true,
    confidence: "certain",
    choiceKey: "B",
    trap: null,
    today: "2026-04-01",
    families,
    id: "a1",
  });
  assert.equal(state.mastery["PRC-01"]?.level, 2);
  assert.equal(state.profile?.xp, xpForChoice(true, "certain"));
  assert.equal(state.profile?.streak, 1);
  state = recordChoice(state, {
    objectionId: "PRC-01",
    family: "PRC",
    correct: true,
    confidence: "guessing",
    choiceKey: "A",
    trap: null,
    today: "2026-04-02",
    families,
    id: "a2",
  });
  assert.equal(state.mastery["PRC-01"]?.level, 2);
  state = recordChoice(state, {
    objectionId: "PRC-01",
    family: "PRC",
    correct: false,
    confidence: "certain",
    choiceKey: "C",
    trap: "pressure",
    today: "2026-04-03",
    families,
    id: "a3",
  });
  assert.equal(state.mastery["PRC-01"]?.level, 1);
  assert.equal(state.attempts.at(-1)?.trap, "pressure");
});

test("spoken scores update mastery on the 8 and 5 boundaries", () => {
  const strong = scoreSpoken(
    "That makes sense, and I would compare too. Which parts of their quote felt most important to you? Two quotes can look the same and still cover different work, like who fixes it if something goes wrong. If theirs truly matches for less, I will tell you. Want to put them side by side? No is fine.",
    "Model answer.",
  );
  const pressured = scoreSpoken(
    "I understand, but you should act now or you will miss out. I guarantee you will make six figures if you decide today. This week only.",
    "Model answer.",
  );
  assert.ok(strong.total >= 8, `expected a clean answer to score at least 8, got ${strong.total}`);
  assert.ok(pressured.total < strong.total);
  assert.deepEqual(scoreSpoken("Same words. Same words.", "Model."), scoreSpoken("Same words. Same words.", "Model."));
  let state = { version: 1 as const, profile: freshProfile({ displayName: "Ada", industry: "travel", experience: "1-3" }), mastery: {}, attempts: [], field: [], journal: [], custom: [], team: null, drillsOn: null, drillsToday: 0 };
  state = recordSpoken(state, { objectionId: "THK-01", family: "THK", transcript: "x", score: strong, today: "2026-05-01", families, id: "s1" });
  assert.equal(state.mastery["THK-01"]?.level, 2);
  const fillers = scoreSpoken("Um um uh uh like like I think you know maybe sort of kind of yes.", "Model.");
  assert.ok(fillers.clarity < 2);
});

test("free plan limits drills and families until the baseline names three", () => {
  assert.equal(drillsPerDay("free"), 1);
  assert.equal(drillsPerDay("pro"), 99);
  assert.deepEqual(unlockedFamilies({ plan: "free", baselineDone: false, weakest: [] }), ["PRC", "THK", "NOI"]);
  assert.equal(unlockedFamilies({ plan: "pro", baselineDone: false, weakest: [] }), null);
  const weakest = weakestFromBaseline([
    { family: "PRC", correct: false, confidence: "certain" },
    { family: "BUD", correct: true, confidence: "guessing" },
    { family: "VAL", correct: true, confidence: "certain" },
    { family: "NOI", correct: false, confidence: "fairly_sure" },
  ]);
  assert.deepEqual(weakest.slice(0, 2).sort(), ["NOI", "PRC"].sort());
  let state = { version: 1 as const, profile: freshProfile({ displayName: "Ada", industry: "home", experience: "3+" }), mastery: {}, attempts: [], field: [], journal: [], custom: [], team: null, drillsOn: null, drillsToday: 0 };
  const first = noteDrill(state, "2026-06-01");
  assert.equal(first.allowed, true);
  const second = noteDrill(first.state, "2026-06-01");
  assert.equal(second.allowed, false);
  state = { ...first.state, profile: { ...first.state.profile!, plan: "pro" } };
  assert.equal(noteDrill(state, "2026-06-01").allowed, true);
});

test("drill round-robin prefers the weakest families and mixes speaking", () => {
  const items = [];
  for (const family of ["PRC", "THK", "NOI", "DIY"] as const) {
    for (let n = 1; n <= 4; n += 1) items.push({ id: `${family}-0${n}`, family });
  }
  const cards = buildDrill({
    items,
    mastery: { "PRC-01": { level: 3, due: "2026-06-10" } },
    weakest: ["THK", "NOI"],
    today: "2026-06-01",
    limit: 8,
    allowSpeak: true,
  });
  assert.equal(cards.length, 8);
  assert.equal(cards[0]?.family, "THK");
  assert.equal(cards[1]?.family, "NOI");
  assert.ok(cards.some((card) => card.mode === "speak"));
  assert.ok(cards.every((card) => card.id !== "PRC-01"));
});

test("titles, habits, and closing ratio stay calm and numeric", () => {
  assert.equal(warriorTitle({ practiced: 0, averageLevel: 0, familiesMastered: 0, familyCount: 25 }), "New voice");
  assert.equal(warriorTitle({ practiced: 4, averageLevel: 2.2, familiesMastered: 0, familyCount: 25 }), "Sparring");
  assert.equal(warriorTitle({ practiced: 20, averageLevel: 5, familiesMastered: 1, familyCount: 25 }), "Floor warrior");
  assert.equal(warriorTitle({ practiced: 500, averageLevel: 5, familiesMastered: 25, familyCount: 25 }), "Objection warrior");
  const habits = habitCounts([
    { correct: false, trap: "pressure" },
    { correct: false, trap: "pressure" },
    { correct: false, trap: "argues" },
    { correct: true, trap: null },
  ]);
  assert.equal(habits[0]?.trap, "pressure");
  const ratio = closingRatio([
    { outcome: "lost", happenedOn: "2026-01-01" },
    { outcome: "lost", happenedOn: "2026-01-02" },
    { outcome: "closed", happenedOn: "2026-02-01" },
    { outcome: "closed", happenedOn: "2026-02-02" },
  ]);
  assert.equal(ratio.earlier, 0);
  assert.equal(ratio.later, 1);
});
