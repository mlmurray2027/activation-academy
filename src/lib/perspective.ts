export type Point = [number, number];
export type Quad = [Point, Point, Point, Point];

/** Where each overhead display sits in public/boardroom.jpg (1280x720): top-left, top-right, bottom-right, bottom-left. */
export const IMAGE_SIZE = { width: 1280, height: 720 };
const photoLeft: Quad = [
  [370, 102],
  [598, 33],
  [598, 285],
  [370, 275],
];
const photoRight: Quad = [
  [622, 33],
  [876, 102],
  [876, 273],
  [622, 285],
];

/** The displays are drawn this much larger than the photo's own screens, grown outward from the seam between them. */
export const SCREEN_SCALE = 1.1;
export const SEAM: Point = [610, 159];

export function enlarge(quad: Quad, factor: number, about: Point = SEAM): Quad {
  return quad.map(([x, y]) => [about[0] + (x - about[0]) * factor, about[1] + (y - about[1]) * factor]) as Quad;
}

export const leftScreen = enlarge(photoLeft, SCREEN_SCALE);
export const rightScreen = enlarge(photoRight, SCREEN_SCALE);

/** Bounding box of both screens, used to place overlays. */
export const screenBounds = {
  left: leftScreen[0][0],
  top: Math.min(leftScreen[1][1], rightScreen[0][1]),
  right: rightScreen[1][0],
  bottom: Math.max(leftScreen[2][1], rightScreen[3][1]),
};

/** Homography taking the rectangle (0,0)-(width,height) onto the quad, as nine numbers a..h,1 in row-major order. */
export function homography(width: number, height: number, quad: Quad) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = quad;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dy3 = y0 - y1 + y2 - y3;
  const denominator = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / denominator;
  const h = (dx1 * dy3 - dx3 * dy1) / denominator;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + h * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + h * y3;
  return { a: a / width, b: b / height, c: x0, d: d / width, e: e / height, f: y0, g: g / width, h: h / height };
}

export function applyHomography(width: number, height: number, quad: Quad, point: Point): Point {
  const m = homography(width, height, quad);
  const [x, y] = point;
  const w = m.g * x + m.h * y + 1;
  return [(m.a * x + m.b * y + m.c) / w, (m.d * x + m.e * y + m.f) / w];
}

/** CSS matrix3d for an element of the given size with transform-origin 0 0. */
export function quadTransform(width: number, height: number, quad: Quad) {
  const m = homography(width, height, quad);
  const values = [m.a, m.d, 0, m.g, m.b, m.e, 0, m.h, 0, 0, 1, 0, m.c, m.f, 0, 1];
  return `matrix3d(${values.map((value) => value.toFixed(8)).join(",")})`;
}
