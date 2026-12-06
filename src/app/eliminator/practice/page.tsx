"use client";

import { useRouter } from "next/navigation";
import { canSpeak, unlockedFamilies } from "@/lib/eliminator/access";
import { buildPractice } from "@/lib/eliminator/drill";
import { useGym } from "@/components/eliminator/shell";
import { Page, PrimaryButton, SecondaryLink } from "@/components/eliminator/ui";

export default function PracticePage() {
  const gym = useGym();
  const router = useRouter();
  if (!gym.ready) return <Page title="Practice"><p>Loading…</p></Page>;
  const plan = gym.state.profile?.plan ?? "free";
  const open = unlockedFamilies(gym.state.profile);
  const pool = gym.summaries.filter((item) => item.objection && (!open || open.includes(item.family)));

  function startRound() {
    const cards = buildPractice({
      items: pool.map((item) => ({ id: item.id, family: item.family })),
      mastery: gym.state.mastery,
      weakest: gym.state.profile?.weakest ?? [],
      today: gym.today,
      limit: plan === "free" ? 4 : 10,
      allowSpeak: false,
      preferFamilies: plan === "team" ? gym.state.team?.playlist : undefined,
    });
    router.push(`/eliminator/practice/quiz?kind=practice&ids=${cards.map((card) => card.id).join(",")}`);
  }

  return (
    <Page title="Practice" lede="Choose the best answer, say it out loud, or walk a short scripted scene.">
      <PrimaryButton onClick={startRound}>{plan === "free" ? "Four-question round" : "Ten-question round"}</PrimaryButton>
      {canSpeak(plan) ? (
        <SecondaryLink href="/eliminator/library">Say one out loud from the library</SecondaryLink>
      ) : (
        <SecondaryLink href="/eliminator/pricing">Say it out loud is on Pro</SecondaryLink>
      )}
      <SecondaryLink href="/eliminator/practice/roleplay">Scripted role-play</SecondaryLink>
      <SecondaryLink href="/eliminator/custom">Your own objections</SecondaryLink>
    </Page>
  );
}
