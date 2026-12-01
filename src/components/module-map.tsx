"use client";

import Link from "next/link";
import { lessons, lessonsInModule, modules } from "@/lib/curriculum";
import { useProgress } from "@/lib/use-progress";

export function ModuleMap() {
  const { ready, complete, unlocked, next, count } = useProgress();

  return (
    <div>
      <p className="text-sm text-muted-foreground">
        {ready ? `${count} of ${lessons.length} lessons recorded.` : "Loading your record…"}
        {next ? ` Next open lesson: ${next.number}. ${next.title}.` : " Every lesson has a recorded action."}
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {modules.map((track) => {
          const items = lessonsInModule(track.slug);
          const done = items.filter((item) => complete(item.slug)).length;
          const available = !ready || items.some((item) => unlocked(item.slug));
          const card = (
            <>
              <p className="text-xs tracking-[0.18em] text-primary uppercase">
                {String(track.number).padStart(2, "0")} · {done}/5
              </p>
              <h2 className="mt-2 font-heading text-2xl">{track.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{track.promise}</p>
              <p className="mt-3 text-xs tracking-wide text-foreground/70 uppercase">
                {!ready ? "Open" : available ? "Enter the classroom" : `Opens after lesson ${items[0].number - 1}`}
              </p>
            </>
          );
          if (!available) {
            return (
              <div key={track.slug} className="rounded-xl border border-border/70 bg-card/60 p-5 opacity-70">
                {card}
              </div>
            );
          }
          return (
            <Link
              key={track.slug}
              href={`/modules/${track.slug}`}
              className="rounded-xl border border-border bg-card p-5 transition hover:border-primary/50"
            >
              {card}
            </Link>
          );
        })}
      </div>
      <p className="mt-8 text-xs text-muted-foreground">
        Lesson one is {lessons[0].title}. Later modules stay closed until the lesson before them has a recorded action.
      </p>
    </div>
  );
}
