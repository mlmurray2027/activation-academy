"use client";

import { METHOD, OWNER, OWNER_PLACE, POSITIONING, TAGLINE } from "@/lib/eliminator/copy";
import { useGym } from "@/components/eliminator/shell";
import { Page, PrimaryLink, SecondaryLink } from "@/components/eliminator/ui";

export default function LandingPage() {
  const gym = useGym();
  const ready = gym.ready && gym.state.profile?.onboarded;
  return (
    <Page>
      <p className="text-sm tracking-wide text-muted-foreground">Private preview</p>
      <h1 className="font-heading text-4xl leading-tight text-balance">Objection Eliminator</h1>
      <p className="text-xl leading-snug">{TAGLINE}</p>
      <p className="max-w-2xl text-lg leading-snug text-muted-foreground">{POSITIONING}</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <PrimaryLink href={ready ? "/eliminator/today" : "/eliminator/start"}>
          {ready ? "Continue today's five minutes" : "Start with a baseline"}
        </PrimaryLink>
        <SecondaryLink href="/eliminator/library">Browse the library</SecondaryLink>
      </div>
      <ol className="grid gap-3 sm:grid-cols-2">
        {METHOD.map((step) => (
          <li key={step.name} className="rounded-3xl border border-border bg-card p-4">
            <h2 className="font-heading text-2xl">{step.letter}. {step.name}</h2>
            <p className="mt-1 leading-snug">{step.line}</p>
          </li>
        ))}
      </ol>
      <p className="text-base leading-snug">
        Built for relationship sellers in travel, insurance, home services, and network marketing.
        Honest answers. No false urgency. No income claims. Words in [brackets] are facts you fill in.
      </p>
      <footer className="border-t border-border pt-4 text-sm text-muted-foreground">
        <p>{OWNER} · {OWNER_PLACE}</p>
        <p className="mt-1">Confidential until release. This preview is private and not for public indexing.</p>
        <p className="mt-2"><a className="underline" href="/eliminator/about">About</a></p>
      </footer>
    </Page>
  );
}
