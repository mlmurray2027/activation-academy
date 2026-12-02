import assert from "node:assert/strict";
import test from "node:test";
import { applyHomography, leftScreen, rightScreen, type Quad } from "../src/lib/perspective.ts";

function close(actual: number, expected: number) {
  assert.ok(Math.abs(actual - expected) < 0.001, `${actual} is not ${expected}`);
}

test("each corner of the source rectangle lands on a corner of its screen", () => {
  const width = 640;
  const height = 480;
  for (const quad of [leftScreen, rightScreen] as Quad[]) {
    const corners: [number, number][] = [
      [0, 0],
      [width, 0],
      [width, height],
      [0, height],
    ];
    corners.forEach((corner, index) => {
      const [x, y] = applyHomography(width, height, quad, corner);
      close(x, quad[index][0]);
      close(y, quad[index][1]);
    });
  }
});

test("the center of the source stays inside its screen", () => {
  const [x, y] = applyHomography(640, 480, leftScreen, [320, 240]);
  assert.ok(x > 370 && x < 598);
  assert.ok(y > 33 && y < 285);
});

test("the two screens meet at the seam from opposite sides", () => {
  assert.ok(leftScreen[1][0] < rightScreen[0][0]);
  assert.ok(leftScreen[0][1] > leftScreen[1][1]);
  assert.ok(rightScreen[1][1] > rightScreen[0][1]);
});
