"use client";

import { useState } from "react";
import { recordSpoken } from "@/lib/eliminator/gym-state";
import { SpeakBox } from "@/components/eliminator/speak-box";
import { useGym } from "@/components/eliminator/shell";
import { Page, PrimaryButton } from "@/components/eliminator/ui";

const TURNS = [
  "We've never cruised. It seems like it's for someone else.",
  "It's a lot of money for something we might not like.",
  "We should talk about it on our own first.",
];

const MODEL = "Fair, and you might be right, a cruise isn't for everyone. What picture comes to mind when you think of one? A lot depends on the ship and the route, so the better question is what you want from the time: rest, food, or something new. Tell me that, and if a cruise isn't the answer, I'll say so. If you'd rather decide together tonight, I can hold the idea until Thursday. No is fine.";

export default function RoleplayPage() {
  const gym = useGym();
  const [step, setStep] = useState(0);
  const [lines, setLines] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const done = step >= TURNS.length;

  function keep() {
    if (!draft.trim()) return;
    setLines((current) => [...current, draft.trim()]);
    setDraft("");
    setStep((current) => current + 1);
  }

  return (
    <Page title="A short scene" lede="A cautious couple planning a 25th anniversary. The buyer lines are scripted. Live role-play comes later.">
      <ol className="flex flex-col gap-3">
        {TURNS.slice(0, step).map((line, index) => (
          <li key={line} className="rounded-2xl border border-border p-3">
            <p className="text-sm text-muted-foreground">Buyer</p>
            <p>{line}</p>
            <p className="mt-2 text-sm text-muted-foreground">You</p>
            <p>{lines[index]}</p>
          </li>
        ))}
      </ol>
      {!done ? (
        <div className="flex flex-col gap-3">
          <p className="rounded-3xl bg-secondary p-4 text-lg">{TURNS[step]}</p>
          <label className="flex flex-col gap-2">
            Your reply
            <textarea value={draft} onChange={(event) => setDraft(event.target.value)} rows={4} className="rounded-2xl border border-border bg-card p-3 text-base" />
          </label>
          <PrimaryButton onClick={keep}>Send</PrimaryButton>
        </div>
      ) : (
        <SpeakBox
          initialTranscript={lines.join(" ")}
          modelAnswer={MODEL}
          onScored={(result) => {
            if (!gym.today) return;
            gym.update((state) =>
              recordSpoken(state, {
                objectionId: "ROLEPLAY",
                family: "FIT",
                transcript: result.transcript,
                score: result.card,
                today: gym.today,
                families: gym.groups,
              }),
            );
          }}
        />
      )}
      {done ? <p className="text-sm text-muted-foreground">Your three replies are in the box. Edit them into one answer, then score it. The buyer in a live scene will come later.</p> : null}
    </Page>
  );
}
