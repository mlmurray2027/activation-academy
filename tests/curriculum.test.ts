import assert from "node:assert/strict";
import test from "node:test";
import { lessons, lessonsInModule, modules } from "../src/lib/curriculum.ts";
import { clipLength, emptyProgress, markComplete } from "../src/lib/progress.ts";

test("every open lesson sits in a module and has a story", () => {
  assert.equal(lessons.length, 65);
  assert.equal(modules.length, 13);
  for (const group of modules) {
    const count = lessonsInModule(group.slug).length;
    assert.ok(count >= 5, `${group.slug} has ${count}`);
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

test("every lesson plays a clip between 30 seconds and 6 minutes", () => {
  assert.equal(lessons.filter((lesson) => lesson.clip).length, lessons.length);
  for (const lesson of lessons) {
    const length = clipLength(lesson.clip!.start, lesson.clip!.end);
    assert.ok(length >= 30 && length <= 360, `${lesson.slug} is ${length}s`);
    assert.ok(lesson.clip!.end > lesson.clip!.start);
  }
});

test("Harvey, Oprah, and Rohn windows do not overlap or run past the talk", () => {
  const limits: Record<string, number> = { "8uPDyzeA1_w": 395, GMWFieBGR7c: 1738, jRS84AI2hVs: 659 };
  const byVideo = new Map<string, { slug: string; start: number; end: number }[]>();
  for (const lesson of lessons) {
    const id = lesson.clip!.youtubeId;
    if (!limits[id]) continue;
    const list = byVideo.get(id) ?? [];
    list.push({ slug: lesson.slug, start: lesson.clip!.start, end: lesson.clip!.end });
    byVideo.set(id, list);
  }
  for (const [id, clips] of byVideo) {
    clips.sort((a, b) => a.start - b.start);
    clips.forEach((clip, index) => {
      assert.ok(clip.end <= limits[id], `${clip.slug} passes the end of ${id}`);
      if (index > 0) assert.ok(clip.start >= clips[index - 1].end, `${clip.slug} overlaps ${clips[index - 1].slug}`);
    });
  }
  for (const name of ["Steve Harvey", "Oprah Winfrey", "Jim Rohn", "John C. Maxwell"]) {
    assert.ok(lessons.some((lesson) => lesson.clip?.speaker === name), name);
  }
});

test("lesson slugs are unique and every lesson belongs to a module", () => {
  const slugs = new Set(lessons.map((lesson) => lesson.slug));
  assert.equal(slugs.size, lessons.length);
  const moduleSlugs = new Set(modules.map((module) => module.slug));
  for (const lesson of lessons) assert.ok(moduleSlugs.has(lesson.moduleSlug), lesson.slug);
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
