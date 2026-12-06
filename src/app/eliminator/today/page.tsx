"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { canSpeak, drillItemLimit, unlockedFamilies } from "@/lib/eliminator/access";
import { buildDrill } from "@/lib/eliminator/drill";
import { masterySnapshot, warriorTitle } from "@/lib/eliminator/gamification";
import { noteDrill } from "@/lib/eliminator/gym-state";
import { useGym } from "@/components/eliminator/shell";
import { Page, PrimaryButton, PrimaryLink, SecondaryLink } from "@/components/eliminator/ui";

export default function TodayPage() {
  const gym = useGym();
  const router = useRouter();
  const [note, setNote] = useState("");
  if (!gym.ready) return <Page title="Today"><p>Loading…</p></Page>;
  const profile = gym.state.profile;
  if (!profile) {
    return (
      <Page title="Today" lede="Five minutes. One method. Honest answers.">
        <PrimaryLink href="/eliminator/start">Set your baseline</PrimaryLink>
      </Page>
    );
  }
  const open = unlockedFamilies(profile);
  const pool = gym.summaries.filter((item) => item.objection && (!open || open.includes(item.family)));
  const cards = buildDrill({
    items: pool.map((item) => ({ id: item.id, family: item.family })),
    mastery: gym.state.mastery,
    weakest: profile.weakest,
    today: gym.today,
    limit: drillItemLimit(profile.plan),
    allowSpeak: canSpeak(profile.plan),
    preferFamilies: profile.plan === "team" ? gym.state.team?.playlist : undefined,
  });
  const snap = masterySnapshot(gym.groups, gym.state.mastery);
  const title = warriorTitle(snap);
  const used = gym.state.drillsOn === gym.today ? gym.state.drillsToday : 0;
  const cap = profile.plan === "free" ? 1 : 99;

  function start() {
    const result = noteDrill(gym.state, gym.today);
    if (!result.allowed) {
      setNote("Today's free drill is already done. Pro opens more rounds, and the library is still here.");
      return;
    }
    gym.update(() => result.state);
    const speak = cards.filter((card) => card.mode === "speak").map((card) => card.id).join(",");
    router.push(`/eliminator/practice/quiz?kind=drill&ids=${cards.map((card) => card.id).join(",")}&speak=${speak}`);
  }

  return (
    <Page title={`Today, ${profile.displayName.split(" ")[0]}`} lede={`${title}. ${profile.streak}-day streak. ${profile.xp} XP.`}>
      {profile.weakest.length ? (
        <p className="text-base">Training first: {profile.weakest.map((code) => gym.families.find((family) => family.code === code)?.name ?? code).join(", ")}.</p>
      ) : (
        <p className="text-base">Your baseline names the three families to train first.</p>
      )}
      {cards.length ? (
        <ol className="flex flex-col gap-2">
          {cards.map((card, index) => {
            const summary = gym.summaries.find((item) => item.id === card.id);
            return (
              <li key={card.id} className="rounded-2xl border border-border px-3 py-3">
                <span className="text-sm text-muted-foreground">{index + 1}. {card.mode === "speak" ? "Say it" : "Choose"} · {card.family}</span>
                <p className="mt-1 leading-snug">{summary?.objection}</p>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="text-lg">You are caught up. Rest, or open a family and rehearse ahead.</p>
      )}
      {cards.length ? <PrimaryButton onClick={start} disabled={used >= cap && profile.plan === "free"}>Start the five minutes</PrimaryButton> : null}
      {note ? <p>{note}</p> : null}
      {profile.plan === "free" ? <p className="text-sm text-muted-foreground">Free includes one drill a day, up to four cards, in three families.</p> : null}
      <div className="flex flex-col gap-3 sm:flex-row">
        <SecondaryLink href="/eliminator/library">Library</SecondaryLink>
        {!profile.baselineDone ? <SecondaryLink href="/eliminator/baseline">Take the baseline</SecondaryLink> : null}
      </div>
    </Page>
  );
}
