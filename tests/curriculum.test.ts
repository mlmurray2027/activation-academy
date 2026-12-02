import assert from "node:assert/strict";
import test from "node:test";
import { lessons, lessonsInModule, modules } from "../src/lib/curriculum.ts";
import { clipLength, emptyProgress, isUnlocked, markComplete } from "../src/lib/progress.ts";

test("fifty lessons sit in ten modules of five", () => {
  assert.equal(lessons.length, 50);
  assert.equal(modules.length, 10);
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

test("ready clips stay between 30 seconds and 3 minutes", () => {
  const clips = lessons.filter((lesson) => lesson.clip);
  assert.equal(clips.length, 43);
  assert.equal(lessons.filter((lesson) => lesson.clip === undefined).length, 7);
  for (const lesson of clips) {
    const length = clipLength(lesson.clip!.start, lesson.clip!.end);
    assert.ok(length >= 30 && length <= 180, `${lesson.slug} is ${length}s`);
    assert.ok(lesson.clip!.end > lesson.clip!.start);
  }
});

test("lessons unlock only after the previous action is recorded", () => {
  let progress = emptyProgress();
  assert.equal(isUnlocked(lessons, progress, lessons[0].slug), true);
  assert.equal(isUnlocked(lessons, progress, lessons[1].slug), false);
  progress = markComplete(progress, lessons[0].slug, "I will finish the four columns tonight.");
  assert.equal(isUnlocked(lessons, progress, lessons[1].slug), true);
  assert.equal(isUnlocked(lessons, progress, lessons[2].slug), false);
});
