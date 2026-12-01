import assert from "node:assert/strict";
import test from "node:test";
import {
  exampleInput,
  people,
  project,
  projectAddition,
  solveRecruits,
} from "../src/lib/growth.ts";

test("the published example reaches 42, 349, and 2,913", () => {
  const series = project(exampleInput);
  assert.equal(people(series[4]), 42);
  assert.equal(people(series[8]), 349);
  assert.equal(people(series[12]), 2913);
});

test("addition stays far behind multiplication", () => {
  const multiplied = people(project(exampleInput).at(-1) ?? 0);
  const added = people(projectAddition(exampleInput).at(-1) ?? 0);
  assert.ok(multiplied > added * 10);
});

test("reverse goal finds a recruit rate that can reach the target", () => {
  const recruits = solveRecruits(exampleInput, 1000);
  const end = people(project({ ...exampleInput, recruitsPerBuilder: recruits }).at(-1) ?? 0);
  assert.ok(end >= 1000);
});
