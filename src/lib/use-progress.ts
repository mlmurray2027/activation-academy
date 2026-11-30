"use client";

import { useCallback, useEffect, useState } from "react";
import { lessons } from "./curriculum";
import {
  PROGRESS_KEY,
  emptyProgress,
  isComplete,
  isUnlocked,
  markComplete,
  nextLesson,
} from "./progress";
import type { ProgressState } from "./types";

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(emptyProgress);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // The saved record lives in localStorage, which the server cannot read.
    // The first paint matches the server; this load happens after mount.
    try {
      const raw = window.localStorage.getItem(PROGRESS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ProgressState;
        if (parsed && Array.isArray(parsed.completed) && parsed.commitments) {
          // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate a browser-only record
          setProgress({
            completed: parsed.completed.filter((slug) => typeof slug === "string"),
            commitments: parsed.commitments,
          });
        }
      }
    } catch {
      setProgress(emptyProgress());
    }
    setReady(true);
  }, []);

  const save = useCallback((next: ProgressState) => {
    setProgress(next);
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
  }, []);

  const record = useCallback(
    (slug: string, commitment: string) => {
      const next = markComplete(progress, slug, commitment);
      save(next);
      return next;
    },
    [progress, save],
  );

  return {
    progress,
    ready,
    record,
    unlocked: (slug: string) => isUnlocked(lessons, progress, slug),
    complete: (slug: string) => isComplete(progress, slug),
    next: nextLesson(lessons, progress),
    count: progress.completed.length,
  };
}
