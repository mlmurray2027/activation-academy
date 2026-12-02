import assert from "node:assert/strict";
import test from "node:test";
import { lessons, lessonsInModule, modules } from "../src/lib/curriculum.ts";
import * as await_cuts from "../src/lib/cuts.ts";
import { clipLength, emptyProgress, markComplete } from "../src/lib/progress.ts";

test("one hundred lessons sit in twenty modules of five", () => {
  assert.equal(lessons.length, 100);
  assert.equal(modules.length, 20);
  for (const module of modules) {
    assert.equal(lessonsInModule(module.slug).length, 5);
  }
  lessons.forEach((lesson, index) => {
    assert.equal(lesson.number, index + 1);
  });
});

test("every lesson has a takeaway and a concrete action", () => {
  for (const lesson of lessons) {
    assert.ok(lesson.takeaway.length > 40);
    assert.ok(lesson.action.length > 20);
    assert.ok(lesson.exercise.length > 20);
    assert.ok(lesson.pillar.length > 2);
  }
});

test("ready clips run twice their review window, within 30 seconds and 6 minutes", () => {
  const clips = lessons.filter((lesson) => lesson.clip);
  assert.equal(clips.length, 43);
  assert.equal(lessons.filter((lesson) => lesson.clip === undefined).length, 57);
  for (const lesson of clips) {
    const length = clipLength(lesson.clip!.start, lesson.clip!.end);
    assert.ok(length >= 30 && length <= 360, `${lesson.slug} is ${length}s`);
    assert.ok(lesson.clip!.end > lesson.clip!.start);
  }
});

test("lesson slugs are unique and every lesson belongs to a module", () => {
  const slugs = new Set(lessons.map((lesson) => lesson.slug));
  assert.equal(slugs.size, lessons.length);
  const moduleSlugs = new Set(modules.map((module) => module.slug));
  for (const lesson of lessons) assert.ok(moduleSlugs.has(lesson.moduleSlug), lesson.slug);
});

test("lessons 51 to 100 feature a voice with a source talk, and play only with a verified cut", () => {
  const { verifiedCuts } = await_cuts;
  const voiceLessons = lessons.slice(50);
  assert.equal(voiceLessons.length, 50);
  for (const lesson of voiceLessons) {
    assert.ok(lesson.featured, lesson.slug);
    assert.match(lesson.featured!.sourceUrl, /^https:\/\/www\.youtube\.com\/watch\?v=/);
    assert.equal(Boolean(lesson.clip), lesson.slug in verifiedCuts, lesson.slug);
  }
});

test("every requested voice anchors at least one lesson", () => {
  const names = new Set(lessons.map((lesson) => lesson.featured?.name));
  for (const name of [
    "Earl Nightingale", "Jim Rohn", "Brian Tracy", "Norman Vincent Peale", "Dale Carnegie",
    "Magic Johnson", "Kobe Bryant", "Oprah Winfrey", "Bill Gates", "Malcolm Gladwell",
    "John C. Maxwell", "Jimmy Evans", "Tudor Bismark", "Myles Munroe", "Jentezen Franklin", "Joel Osteen",
  ]) {
    assert.ok(names.has(name), `${name} has no lesson`);
  }
});

test("any lesson can be recorded first, in any order, and each counts once toward 100", () => {
  let progress = emptyProgress();
  progress = markComplete(progress, lessons[40].slug, "I will finish the four columns tonight.");
  progress = markComplete(progress, lessons[2].slug, "I will call two people this week.");
  progress = markComplete(progress, lessons[40].slug, "I will finish the four columns tomorrow.");
  assert.equal(progress.completed.length, 2);
  assert.deepEqual(progress.completed, [lessons[40].slug, lessons[2].slug]);
  assert.equal(progress.commitments[lessons[40].slug], "I will finish the four columns tomorrow.");
});

test("stretching doubles a window and stops at the end of the video", async () => {
  const { stretchedEnd } = await import("../src/lib/curriculum.ts");
  assert.equal(stretchedEnd("unknown-video", 100, 160), 220);
  assert.equal(stretchedEnd("UF8uR6Z6KLc", 821, 888), 904);
  assert.equal(stretchedEnd("sHNDQ9HW1eA", 0, 129), 129);
});
