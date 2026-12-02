"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { Boardroom } from "@/components/boardroom";
import { StoryScreen } from "@/components/story-screen";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import { adjacentLessons, getModule, lessons } from "@/lib/curriculum";
import { formatClock } from "@/lib/progress";
import { useProgress } from "@/lib/use-progress";
import type { Lesson } from "@/lib/types";

export function LessonRoom({ lesson }: { lesson: Lesson }) {
  const { ready, unlocked, complete, record, progress } = useProgress();
  const track = getModule(lesson.moduleSlug);
  const { next } = adjacentLessons(lesson.slug);
  const open = ready && unlocked(lesson.slug);
  const already = complete(lesson.slug);
  const [cut, setCut] = useState(!lesson.clip);
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);
  const onCut = useCallback(() => setCut(true), []);

  const stored = progress.commitments[lesson.slug] ?? "";
  const draft = text || stored;
  const longEnough = draft.trim().length >= 24;

  if (!ready) {
    return <p className="px-4 py-16 text-center text-muted-foreground">Opening the boardroom…</p>;
  }

  if (!open) {
    const previous = lessons[lesson.number - 2];
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="text-xs tracking-[0.22em] text-primary uppercase">Lesson {lesson.number} is locked</p>
        <h1 className="mt-3 font-heading text-3xl">{lesson.title}</h1>
        <p className="mt-4 text-muted-foreground">
          Finish the lesson before this one and record the action. The Academy opens the next door only after you have written what you will do.
        </p>
        {previous ? (
          <Link className={cn(buttonVariants(), "mt-6")} href={`/lessons/${previous.slug}`}>
            Return to lesson {previous.number}
          </Link>
        ) : null}
      </div>
    );
  }

  function onRecord() {
    if (!longEnough || !cut) return;
    record(lesson.slug, draft);
    setSaved(true);
  }

  return (
    <div className="py-6 sm:py-10">
      <div className="mx-auto max-w-5xl px-4">
        <p className="text-xs tracking-[0.2em] text-primary uppercase">
          Module {track?.number} · {track?.title} · Lesson {lesson.number} of {lessons.length}
        </p>
        <h1 className="mt-2 font-heading text-3xl sm:text-4xl">{lesson.title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-foreground/90">{lesson.opening}</p>
      </div>

      <div className="mt-6">
        <Boardroom
          caption={
            lesson.clip
              ? `${lesson.clip.speaker} · ${formatClock(lesson.clip.start)}–${formatClock(lesson.clip.end)} · press play, and the screens go black when the story lands`
              : lesson.featured
                ? `Featured voice · ${lesson.featured.name} · the excerpt is still being cut. The principle and the action below are ready.`
                : "The source video for this story is not available right now. The principle and the action below are ready."
          }
          screen={(layout) => (
            <StoryScreen
              clip={lesson.clip}
              holding={
                lesson.featured
                  ? `${lesson.featured.name} is the voice for this lesson. The excerpt is still being cut, so the screens stay dark while the work under them counts.`
                  : "The story is not on the screens today. The work under them still counts."
              }
              layout={layout}
              onCutToBlack={onCut}
            />
          )}
        />
      </div>

      <div className="mx-auto max-w-5xl px-4">
      {lesson.clip ? (
        <p className="mt-3 text-sm text-muted-foreground">
          Source: {lesson.clip.source}.{" "}
          <a className="text-primary underline-offset-4 hover:underline" href={lesson.clip.sourceUrl} target="_blank" rel="noreferrer">
            Open the full talk
          </a>
          . The Academy stops the excerpt on purpose.
        </p>
      ) : lesson.featured ? (
        <p className="mt-3 text-sm text-muted-foreground">
          Featured voice: {lesson.featured.name}, {lesson.featured.role}. Full talk: {lesson.featured.source}.{" "}
          <a className="text-primary underline-offset-4 hover:underline" href={lesson.featured.sourceUrl} target="_blank" rel="noreferrer">
            Open the full talk
          </a>
          . The excerpt for this lesson is still being cut.
        </p>
      ) : null}

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <section className="rounded-xl border border-border bg-card p-5 sm:p-6">
          <p className="text-xs tracking-[0.18em] text-primary uppercase">The Activation Takeaway</p>
          <p className="mt-3 text-base leading-relaxed">{lesson.takeaway}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Pillar · <span className="text-foreground">{lesson.pillar}</span>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-foreground/90">
            <span className="text-primary">Best practice. </span>
            {lesson.practice}
          </p>
        </section>

        <section className="rounded-xl border border-primary/30 bg-card p-5 sm:p-6">
          <p className="text-xs tracking-[0.18em] text-primary uppercase">Activate Your Next</p>
          <p className="mt-3 text-sm leading-relaxed">{lesson.exercise}</p>
          <label className="mt-4 block text-sm font-medium" htmlFor="commitment">
            {lesson.action}
          </label>
          <Textarea
            id="commitment"
            className="mt-2 min-h-28"
            value={draft}
            onChange={(event) => {
              setText(event.target.value);
              setSaved(false);
            }}
            placeholder="Write the action in your own words. One concrete move is enough."
          />
          <p className="mt-2 text-xs text-muted-foreground">
            {lesson.clip
              ? cut
                ? "The story has ended. Record the action to open the next lesson."
                : "Watch until the screen goes black. Then the action can be recorded."
              : "Record the action to open the next lesson."}
          </p>
          <Button className="mt-4 w-full" disabled={!cut || !longEnough} onClick={onRecord}>
            {already ? "Update this commitment" : "Record this and open the next lesson"}
          </Button>
          {saved || already ? (
            <div className="mt-4 text-sm">
              <p className="text-primary">Recorded on this device.</p>
              {next && (saved || already) ? (
                <Link className="mt-2 inline-block text-foreground underline-offset-4 hover:underline" href={`/lessons/${next.slug}`}>
                  Continue to lesson {next.number}: {next.title}
                </Link>
              ) : null}
              {!next && (saved || already) ? (
                <p className="mt-2">
                  You have finished all {lessons.length} lessons. Your record is on the{" "}
                  <Link className="underline-offset-4 hover:underline" href="/record">
                    My record
                  </Link>{" "}
                  page.
                </p>
              ) : null}
            </div>
          ) : null}
        </section>
      </div>
      </div>
    </div>
  );
}
