"use client";

import { useCallback, useEffect, useState } from "react";
import { lessons } from "./curriculum";
import {
  PROGRESS_KEY,
  emptyProgress,
  isComplete,
  markComplete,
  nextLesson,
} from "./progress";
import type { ProgressState } from "./types";

const PROGRESS_EVENT = "activation-academy:progress";

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(emptyProgress);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // The saved record lives in localStorage, which the server cannot read.
    // The first paint matches the server; this load happens after mount.
    const load = () => {
      try {
        const raw = window.localStorage.getItem(PROGRESS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as ProgressState;
          if (parsed && Array.isArray(parsed.completed) && parsed.commitments) {
            setProgress({
              completed: parsed.completed.filter((slug) => typeof slug === "string"),
              commitments: parsed.commitments,
            });
          }
        }
      } catch {
        setProgress(emptyProgress());
      }
    };
    load();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- marks hydration finished
    setReady(true);
    window.addEventListener(PROGRESS_EVENT, load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, load);
      window.removeEventListener("storage", load);
    };
  }, []);

  const save = useCallback((next: ProgressState) => {
    setProgress(next);
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(PROGRESS_EVENT));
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
    complete: (slug: string) => isComplete(progress, slug),
    next: nextLesson(lessons, progress),
    count: progress.completed.length,
  };
}
