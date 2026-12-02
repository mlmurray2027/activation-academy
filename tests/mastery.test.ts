import assert from "node:assert/strict";
import test from "node:test";
import { allPillars, masteryLessonCount, masteryLevels } from "../src/lib/mastery.ts";

test("four levels hold twenty pillars of five lessons", () => {
  assert.equal(masteryLevels.length, 4);
  assert.equal(allPillars.length, 20);
  assert.equal(masteryLessonCount, 100);
  for (const level of masteryLevels) assert.equal(level.pillars.length, 5);
  for (const pillar of allPillars) assert.equal(pillar.lessons.length, 5);
});

test("pillars are numbered in order and every lesson names an action", () => {
  allPillars.forEach((pillar, index) => assert.equal(pillar.number, index + 1));
  for (const pillar of allPillars) {
    for (const lesson of pillar.lessons) {
      assert.ok(lesson.title.length > 3);
      assert.ok(lesson.action.length > 20);
    }
  }
});
