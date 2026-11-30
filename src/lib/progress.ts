import type { Lesson, ProgressState } from "./types";

export const PROGRESS_KEY = "activation-academy.v1";

export const emptyProgress = (): ProgressState => ({
  commitments: {},
  completed: [],
});

export function lessonIndex(lessons: Lesson[], slug: string) {
  return lessons.findIndex((lesson) => lesson.slug === slug);
}

export function isUnlocked(lessons: Lesson[], progress: ProgressState, slug: string) {
  const index = lessonIndex(lessons, slug);
  if (index < 0) return false;
  if (index === 0) return true;
  return progress.completed.includes(lessons[index - 1].slug);
}

export function isComplete(progress: ProgressState, slug: string) {
  return progress.completed.includes(slug);
}

export function nextLesson(lessons: Lesson[], progress: ProgressState) {
  return lessons.find((lesson) => !progress.completed.includes(lesson.slug)) ?? null;
}

export function markComplete(
  progress: ProgressState,
  slug: string,
  commitment: string,
): ProgressState {
  const text = commitment.trim();
  const completed = progress.completed.includes(slug)
    ? progress.completed
    : [...progress.completed, slug];
  return {
    completed,
    commitments: { ...progress.commitments, [slug]: text },
  };
}

export function clipLength(start: number, end: number) {
  return end - start;
}

export function formatClock(totalSeconds: number) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(seconds / 60);
  const remain = seconds % 60;
  return `${minutes}:${remain.toString().padStart(2, "0")}`;
}
