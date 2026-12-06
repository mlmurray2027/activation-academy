"use client";

import { BASELINE_FAMILIES } from "@/lib/eliminator/copy";
import { baselinePick } from "@/lib/eliminator/drill";
import { Quiz } from "@/components/eliminator/quiz";
import { useGym } from "@/components/eliminator/shell";
import { Page, PrimaryLink } from "@/components/eliminator/ui";

export default function BaselinePage() {
  const gym = useGym();
  if (!gym.ready) return <Page title="Baseline"><p>Loading…</p></Page>;
  if (!gym.state.profile) {
    return (
      <Page title="Baseline" lede="Tell us who you are first.">
        <PrimaryLink href="/eliminator/start">Set up</PrimaryLink>
      </Page>
    );
  }
  const ids = baselinePick(
    gym.summaries.map((item) => ({ id: item.id, family: item.family, difficulty: item.difficulty })),
    BASELINE_FAMILIES,
  );
  return <Quiz ids={ids} kind="baseline" />;
}
