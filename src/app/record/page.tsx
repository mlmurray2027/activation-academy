"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { lessons, moduleForLesson } from "@/lib/curriculum";
import { useProgress } from "@/lib/use-progress";

export default function RecordPage() {
  const { ready, progress, count, next } = useProgress();
  const [copied, setCopied] = useState(false);
  const lines = lessons
    .filter((lesson) => progress.commitments[lesson.slug])
    .map((lesson) => `${lesson.number}. ${lesson.title}: ${progress.commitments[lesson.slug]}`);

  async function share() {
    const text = [
      "My Activation Academy record — 100 Ways to Recognize Your Next",
      "",
      ...lines,
      "",
      "From No Time to Waste.",
    ].join("\n");
    try {
      if (navigator.share) {
        await navigator.share({ title: "Activation Academy", text });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      }
    } catch {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      } catch {
        setCopied(false);
      }
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">My record</p>
      <h1 className="mt-2 font-heading text-4xl">What you said you would do</h1>
      <p className="mt-3 text-muted-foreground">
        {ready ? `${count} of ${lessons.length} lessons have a written action on this device.` : "Opening your record…"}{" "}
        Nothing here is sent to a server. Clearing this browser clears the record.
      </p>
      {next ? (
        <p className="mt-4 text-sm">
          Continue with{" "}
          <Link className="text-primary hover:underline" href={`/lessons/${next.slug}`}>
            lesson {next.number}: {next.title}
          </Link>
          .
        </p>
      ) : ready ? (
        <p className="mt-4 text-sm text-primary">Every lesson on this device has a recorded action.</p>
      ) : null}

      <ol className="mt-8 space-y-4">
        {lessons.map((lesson) => {
          const text = progress.commitments[lesson.slug];
          const track = moduleForLesson(lesson.slug);
          if (!text) return null;
          return (
            <li key={lesson.slug} className="rounded-xl border border-border bg-card p-5">
              <p className="text-xs tracking-[0.16em] text-primary uppercase">
                Lesson {lesson.number} · {track?.title}
              </p>
              <h2 className="mt-1 font-heading text-xl">{lesson.title}</h2>
              <p className="mt-2 text-sm leading-relaxed">{text}</p>
            </li>
          );
        })}
      </ol>

      {count > 0 ? (
        <Button className="mt-6" onClick={share}>
          {copied ? "Copied to the clipboard" : "Share this record"}
        </Button>
      ) : ready ? (
        <p className="mt-8 text-sm text-muted-foreground">
          Lesson 1 is open.{" "}
          <Link className="text-primary hover:underline" href={`/lessons/${lessons[0].slug}`}>
            Start with {lessons[0].title}.
          </Link>
        </p>
      ) : null}
    </main>
  );
}
