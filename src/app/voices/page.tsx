import type { Metadata } from "next";
import Link from "next/link";
import { lessons, speakerIndex } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "Voices",
  description: "The thinkers, coaches, athletes, founders and pastors the Activation Academy learns from, with the lessons each one anchors.",
};

export default function VoicesPage() {
  const everyone = speakerIndex()
    .filter((person) => person.lessons.length > 0)
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">Activation Academy</p>
      <h1 className="mt-2 font-heading text-4xl sm:text-5xl">The voices in the room</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        {everyone.length} speakers have lessons on the screens, across {lessons.length} stories. Steve Harvey, Oprah Winfrey, and Jim Rohn carry the lessons that used to have no footage. Every talk is a public upload on its original channel. The Academy links to it and does not host it. A speaker is named because that passage is the story, not because they wrote the lesson.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {everyone.map((person) => (
          <section key={person.name} className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-heading text-2xl">{person.name}</h2>
            {person.role ? <p className="mt-1 text-sm text-muted-foreground">{person.role}</p> : null}
            <p className="mt-3 text-xs tracking-[0.18em] text-primary uppercase">
              {person.lessons.length} {person.lessons.length === 1 ? "lesson" : "lessons"}
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              {person.lessons.map((lesson) => (
                <li key={lesson.slug}>
                  <Link className="underline-offset-4 hover:underline" href={`/lessons/${lesson.slug}`}>
                    {lesson.number}. {lesson.title}
                  </Link>
                </li>
              ))}
            </ul>
            {person.videos.length ? (
              <>
                <p className="mt-4 text-xs tracking-[0.18em] text-primary uppercase">Source talks</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {person.videos.map((video) => (
                    <li key={video.id}>
                      <a
                        className="text-foreground/90 underline-offset-4 hover:text-primary hover:underline"
                        href={`https://www.youtube.com/watch?v=${video.id}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {video.title}
                      </a>
                      <span className="text-muted-foreground"> · {video.channel}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </section>
        ))}
      </div>
    </main>
  );
}
