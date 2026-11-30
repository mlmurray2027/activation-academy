"use client";

import Link from "next/link";
import { lessonsInModule } from "@/lib/curriculum";
import { formatClock } from "@/lib/progress";
import { useProgress } from "@/lib/use-progress";
import type { Module } from "@/lib/types";

export function ModuleLessons({ module }: { module: Module }) {
  const items = lessonsInModule(module.slug);
  const { ready, unlocked, complete } = useProgress();

  return (
    <ol className="mt-8 space-y-3">
      {items.map((lesson) => {
        const open = !ready || unlocked(lesson.slug);
        const done = complete(lesson.slug);
        const body = (
          <>
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-xs tracking-[0.16em] text-primary uppercase">
                Lesson {lesson.number}
                {lesson.clip ? ` · ${formatClock(lesson.clip.end - lesson.clip.start)} story` : " · story in edit"}
              </p>
              <span className="text-xs text-muted-foreground">
                {done ? "Recorded" : open ? "Open" : "Locked"}
              </span>
            </div>
            <h2 className="mt-1 font-heading text-2xl">{lesson.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{lesson.pillar}</p>
          </>
        );
        if (!open) {
          return (
            <li key={lesson.slug} className="rounded-xl border border-border/70 bg-card/50 p-5 opacity-70">
              {body}
            </li>
          );
        }
        return (
          <li key={lesson.slug}>
            <Link href={`/lessons/${lesson.slug}`} className="block rounded-xl border border-border bg-card p-5 hover:border-primary/50">
              {body}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
