"use client";

import Link from "next/link";
import { useState } from "react";
import { DIFFICULTY_LABEL, METHOD } from "@/lib/eliminator/copy";
import { canSpeak, familyUnlocked, unlockedFamilies } from "@/lib/eliminator/access";
import { recordLearn } from "@/lib/eliminator/gym-state";
import type { Objection } from "@/lib/eliminator/types";
import { useGym } from "./shell";
import { LockedNote, Page, PrimaryLink, SecondaryLink } from "./ui";

function hear(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.96;
  window.speechSynthesis.speak(utter);
}

export function Studio({ item }: { item: Objection }) {
  const gym = useGym();
  const [open, setOpen] = useState(false);
  const [credited, setCredited] = useState(false);
  const unlocked = familyUnlocked(item.family, gym.ready ? unlockedFamilies(gym.state.profile) : ["PRC", "THK", "NOI"]);
  if (gym.ready && !unlocked) {
    return (
      <LockedNote
        title="This family is on Pro"
        body="Free practice includes three families: learn cards and multiple choice. The full library, including this one, is on Pro."
      />
    );
  }
  const favorite = gym.state.profile?.favorites.includes(item.id) ?? false;
  const level = gym.state.mastery[item.id]?.level;
  const family = gym.families.find((entry) => entry.code === item.family);

  function reveal() {
    setOpen(true);
    if (credited || !gym.today) return;
    setCredited(true);
    gym.update((state) => recordLearn(state, { today: gym.today, families: gym.groups }));
  }

  return (
    <Page title={family?.name ?? item.family} lede={DIFFICULTY_LABEL[item.difficulty]}>
      <article className="rounded-3xl border border-border bg-card p-4">
        <p className="text-xl leading-snug">{item.objection}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="min-h-11 rounded-xl border border-border px-3 text-sm" onClick={() => hear(item.objection)}>
            Hear it
          </button>
          <button
            type="button"
            className="min-h-11 rounded-xl border border-border px-3 text-sm"
            aria-pressed={favorite}
            onClick={() => gym.update((state) => {
              if (!state.profile) return state;
              const has = state.profile.favorites.includes(item.id);
              return {
                ...state,
                profile: {
                  ...state.profile,
                  favorites: has ? state.profile.favorites.filter((id) => id !== item.id) : [...state.profile.favorites, item.id],
                },
              };
            })}
          >
            {favorite ? "Saved" : "Save"}
          </button>
          {level ? <span className="inline-flex min-h-11 items-center text-sm text-muted-foreground">Level {level} of 5</span> : null}
        </div>
      </article>
      {open ? (
        <div className="flex flex-col gap-3">
          <section className="rounded-3xl border border-border p-4">
            <h2 className="font-medium">What it often means</h2>
            <p className="mt-1 leading-snug">{item.hiddenConcern}</p>
          </section>
          <ol className="flex flex-col gap-3">
            {METHOD.map((step, stepIndex) => (
              <li key={step.name} className="rounded-3xl border border-border p-4">
                <h2 className="font-medium">{step.letter}. {step.name}</h2>
                <p className="mt-1 leading-snug">{item.elimBeats[stepIndex]}</p>
              </li>
            ))}
          </ol>
          <section className="rounded-3xl border border-border p-4">
            <h2 className="font-medium">Follow-up question</h2>
            <p className="mt-1 leading-snug">{item.followUpQuestion}</p>
          </section>
          {item.coachTip ? (
            <section className="rounded-3xl bg-secondary p-4">
              <h2 className="font-medium">Coach tip</h2>
              <p className="mt-1 leading-snug">{item.coachTip}</p>
            </section>
          ) : null}
        </div>
      ) : (
        <button type="button" className="min-h-12 rounded-2xl bg-primary px-4 text-base font-medium text-primary-foreground" onClick={reveal}>
          Reveal the concern and the four beats
        </button>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <PrimaryLink href={`/eliminator/practice/quiz?kind=practice&ids=${item.id}`}>Practice this choice</PrimaryLink>
        {canSpeak(gym.state.profile?.plan ?? "free") ? (
          <SecondaryLink href={`/eliminator/practice/speak/${item.id}`}>Say it out loud</SecondaryLink>
        ) : (
          <Link href="/eliminator/pricing" className="inline-flex min-h-12 items-center text-base underline">Say it out loud is on Pro</Link>
        )}
      </div>
    </Page>
  );
}
