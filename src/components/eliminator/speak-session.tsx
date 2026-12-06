"use client";

import { recordSpoken } from "@/lib/eliminator/gym-state";
import type { Objection } from "@/lib/eliminator/types";
import { SpeakBox } from "./speak-box";
import { useGym } from "./shell";
import { Page } from "./ui";

export function SpeakSession({ item }: { item: Objection }) {
  const gym = useGym();
  return (
    <Page title="Say it out loud" lede={item.objection}>
      <SpeakBox
        modelAnswer={item.bestResponse}
        onScored={(result) => {
          if (!gym.today) return;
          gym.update((state) =>
            recordSpoken(state, {
              objectionId: item.id,
              family: item.family,
              transcript: result.transcript,
              score: result.card,
              today: gym.today,
              families: gym.groups,
            }),
          );
        }}
      />
    </Page>
  );
}
