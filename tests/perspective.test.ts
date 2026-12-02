import assert from "node:assert/strict";
import test from "node:test";
import { SCREEN_SCALE, applyHomography, leftScreen, rightScreen, type Quad } from "../src/lib/perspective.ts";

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
  assert.ok(x > leftScreen[0][0] && x < leftScreen[1][0]);
  assert.ok(y > leftScreen[1][1] && y < leftScreen[2][1]);
});

test("the two screens meet at the seam from opposite sides", () => {
  assert.ok(leftScreen[1][0] < rightScreen[0][0]);
  assert.ok(leftScreen[0][1] > leftScreen[1][1]);
  assert.ok(rightScreen[1][1] > rightScreen[0][1]);
});

test("the screens are 10 percent larger than the photo displays and stay centered on the seam", () => {
  assert.equal(SCREEN_SCALE, 1.1);
  close(rightScreen[1][0] - leftScreen[0][0], (876 - 370) * 1.1);
  close((leftScreen[0][0] + rightScreen[1][0]) / 2, 610 + ((370 + 876) / 2 - 610) * 1.1);
});
