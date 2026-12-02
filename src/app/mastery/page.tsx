import type { Metadata } from "next";
import Link from "next/link";
import { getLesson } from "@/lib/curriculum";
import { masteryLessonCount, masteryLevels } from "@/lib/mastery";
import { slugify } from "@/lib/slug";

export const metadata: Metadata = {
  title: "Entrepreneurial Mastery Center",
  description: "Four levels, twenty pillars, one hundred lessons that move a builder from self-mastery to scale.",
};

export default function MasteryPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">Activation Academy</p>
      <h1 className="mt-2 font-heading text-4xl sm:text-5xl">Entrepreneurial Mastery Center</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        The map for the full hundred lessons: {masteryLevels.length} levels, 20 pillars, {masteryLessonCount} lessons. Each lesson ends in one action you can measure. Pillars 6 to 15 are open in the boardroom as lessons 51 to 100. Pillars 1 to 5 and 16 to 20 are the map ahead.
      </p>
      <p className="mt-3 text-sm">
        <Link href="/modules" className="text-primary hover:underline">
          Open the boardroom lessons
        </Link>{" "}
        ·{" "}
        <Link href="/growth" className="text-primary hover:underline">
          Try the Growth Simulator
        </Link>
      </p>

      <div className="mt-10 space-y-12">
        {masteryLevels.map((level) => (
          <section key={level.number} aria-labelledby={`level-${level.number}`}>
            <p className="text-xs tracking-[0.2em] text-primary uppercase">Level {level.number}</p>
            <h2 id={`level-${level.number}`} className="mt-1 font-heading text-3xl">
              {level.title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{level.focus}</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {level.pillars.map((pillar) => (
                <details key={pillar.number} className="group rounded-xl border border-border bg-card p-5 open:border-primary/50">
                  <summary className="cursor-pointer list-none">
                    <span className="text-xs tracking-[0.18em] text-primary uppercase">
                      Pillar {String(pillar.number).padStart(2, "0")}
                    </span>
                    <span className="mt-1 block font-heading text-xl">{pillar.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{pillar.promise}</span>
                    <span className="mt-2 block text-xs text-primary group-open:hidden">Show the five lessons</span>
                  </summary>
                  <ol className="mt-4 space-y-3 text-sm">
                    {pillar.lessons.map((lesson, index) => (
                      <li key={lesson.title}>
                        <p>
                          <span className="text-primary">
                            {pillar.number}.{index + 1}
                          </span>{" "}
                          {getLesson(slugify(lesson.title))?.pillar === pillar.title ? (
                            <Link className="underline-offset-4 hover:underline" href={`/lessons/${slugify(lesson.title)}`}>
                              {lesson.title}
                            </Link>
                          ) : (
                            lesson.title
                          )}
                        </p>
                        <p className="mt-0.5 text-muted-foreground">Action: {lesson.action}</p>
                      </li>
                    ))}
                  </ol>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
