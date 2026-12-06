"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CONFIDENCE_LABEL, TRAP_LABEL } from "@/lib/eliminator/copy";
import { applyOutcome, outcomeForChoice, outcomeForSpoken } from "@/lib/eliminator/leitner";
import { completeBaseline, recordChoice, recordSpoken } from "@/lib/eliminator/gym-state";
import { shuffle } from "@/lib/eliminator/shuffle";
import type { Confidence, Objection, Trap } from "@/lib/eliminator/types";
import { weakestFromBaseline } from "@/lib/eliminator/access";
import { SpeakBox } from "./speak-box";
import { useGym } from "./shell";
import { Muted, Page, PrimaryLink, SecondaryButton } from "./ui";

type RoundResult = {
  id: string;
  family: Objection["family"];
  correct: boolean;
  confidence: Confidence;
  from: number;
  to: number;
};

function speakObjection(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return false;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.96;
  window.speechSynthesis.speak(utter);
  return true;
}

export function Quiz({
  ids,
  speakIds = [],
  kind,
}: {
  ids: string[];
  speakIds?: string[];
  kind: "baseline" | "drill" | "practice";
}) {
  const gym = useGym();
  const [remote, setRemote] = useState<Objection[] | null>(null);
  const [error, setError] = useState("");
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [revealed, setRevealed] = useState<RoundResult | null>(null);
  const [results, setResults] = useState<RoundResult[]>([]);
  const savedBaseline = useRef(false);
  const [left, setLeft] = useState(kind === "drill" ? 300 : 0);

  useEffect(() => {
    if (kind !== "drill") return;
    const timer = window.setInterval(() => setLeft((value) => (value > 0 ? value - 1 : 0)), 1000);
    return () => window.clearInterval(timer);
  }, [kind]);

  const missingKey = ids.filter((id) => !id.startsWith("CUS-")).join(",");
  const customs = useMemo(() => {
    return ids
      .map((id) => gym.state.custom.find((item) => item.id === id))
      .filter((item): item is NonNullable<typeof item> => !!item && item.wrongs.length >= 3)
      .map((item) => ({
        id: item.id,
        family: item.family,
        objection: item.objection,
        hiddenConcern: item.hiddenConcern,
        bestResponse: item.bestResponse,
        followUpQuestion: item.followUpQuestion,
        difficulty: 2 as const,
        industries: [] as string[],
        elimBeats: [item.bestResponse, "", "", ""] as [string, string, string, string],
        coachTip: "",
        choices: [
          { key: "A" as const, text: item.bestResponse, isBest: true, trap: null, rationale: "It follows Empathize, Locate, Illuminate, and Move forward." },
          ...item.wrongs.slice(0, 3).map((wrong, wrongIndex) => ({
            key: (["B", "C", "D"] as const)[wrongIndex],
            text: wrong.text,
            isBest: false,
            trap: wrong.trap,
            rationale: wrong.rationale,
          })),
        ],
      }));
  }, [ids, gym.state.custom]);
  const items = useMemo(() => {
    if (!missingKey) return customs;
    if (!remote) return null;
    const byId = new Map([...remote, ...customs].map((entry) => [entry.id, entry]));
    return ids.map((id) => byId.get(id)).filter((entry): entry is Objection => !!entry);
  }, [customs, remote, missingKey, ids]);

  useEffect(() => {
    if (!missingKey) return;
    let cancel = false;
    fetch(`/api/objections?ids=${encodeURIComponent(missingKey)}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("locked");
        return response.json() as Promise<{ items: Objection[] }>;
      })
      .then((data) => {
        if (!cancel) setRemote(data.items);
      })
      .catch(() => {
        if (!cancel) setError("This round could not load. If the preview asks for a code, enter it and try again.");
      });
    return () => {
      cancel = true;
    };
  }, [missingKey]);

  const item = items?.[index];
  const order = useMemo(() => {
    if (!item) return [];
    const seen = gym.state.mastery[item.id]?.seen ?? 0;
    return shuffle(item.choices, `${item.id}:${seen}`);
  }, [item, gym.state.mastery]);

  function grade(confidence: Confidence) {
    if (!item || !picked || !gym.today) return;
    const choice = item.choices.find((entry) => entry.key === picked);
    if (!choice) return;
    const had = gym.state.mastery[item.id];
    const outcome = outcomeForChoice(choice.isBest, confidence);
    const next = applyOutcome(had ? had.level : null, outcome, gym.today);
    const row: RoundResult = {
      id: item.id,
      family: item.family,
      correct: choice.isBest,
      confidence,
      from: had?.level ?? 1,
      to: next.level,
    };
    gym.update((state) =>
      recordChoice(state, {
        objectionId: item.id,
        family: item.family,
        correct: choice.isBest,
        confidence,
        choiceKey: choice.key,
        trap: choice.trap as Trap | null,
        today: gym.today,
        families: gym.groups,
      }),
    );
    setRevealed(row);
    setResults((current) => [...current, row]);
  }

  function gradeSpoken(total: number) {
    if (!item || !gym.today) return;
    const had = gym.state.mastery[item.id];
    const outcome = outcomeForSpoken(total);
    const next = applyOutcome(had ? had.level : null, outcome, gym.today);
    const row: RoundResult = {
      id: item.id,
      family: item.family,
      correct: outcome !== "wrong",
      confidence: outcome === "up" ? "certain" : "guessing",
      from: had?.level ?? 1,
      to: next.level,
    };
    setRevealed(row);
    setResults((current) => [...current, row]);
  }

  function advance() {
    if (kind === "baseline" && items && index + 1 >= items.length && !savedBaseline.current) {
      savedBaseline.current = true;
      const weakest = weakestFromBaseline(results.map((row) => ({ family: row.family, correct: row.correct, confidence: row.confidence })));
      gym.update((state) => (state.profile?.baselineDone ? state : completeBaseline(state, weakest, gym.groups)));
    }
    setPicked(null);
    setRevealed(null);
    setIndex((current) => current + 1);
  }

  if (!gym.ready || (!items && !error)) {
    return <Page title="Practice"><Muted>Loading this round…</Muted></Page>;
  }
  if (error) return <Page title="Practice"><p className="text-lg">{error}</p></Page>;
  if (!items?.length) return <Page title="Practice"><p className="text-lg">Nothing is due in the families you can practice.</p></Page>;

  if (index >= items.length) {
    const correct = results.filter((row) => row.correct).length;
    const names = gym.families;
    const weakest = kind === "baseline"
      ? weakestFromBaseline(results.map((row) => ({ family: row.family, correct: row.correct, confidence: row.confidence })))
      : gym.state.profile?.weakest ?? [];
    return (
      <Page title="Round complete" lede={`${correct} of ${results.length} followed E.L.I.M. best.`}>
        <p className="text-lg">{gym.state.profile ? `${gym.state.profile.xp} XP. Streak: ${gym.state.profile.streak} day${gym.state.profile.streak === 1 ? "" : "s"}.` : null}</p>
        {kind === "baseline" ? (
          <section className="rounded-3xl border border-border bg-card p-4">
            <h2 className="font-heading text-2xl">Your first three families</h2>
            <ul className="mt-3 space-y-2 text-lg">
              {weakest.map((code) => (
                <li key={code}>{names.find((family) => family.code === code)?.name ?? code}</li>
              ))}
            </ul>
            <p className="mt-3 text-muted-foreground">Start here. The daily drill will lean on these until they get steadier.</p>
          </section>
        ) : null}
        <ul className="space-y-2">
          {results.map((row) => (
            <li key={row.id} className="rounded-2xl border border-border px-3 py-2 text-sm">
              {row.id}: level {row.from} → {row.to}. {row.correct ? "On the best path." : "Back to level 1 to rehearse."}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 sm:flex-row">
          <PrimaryLink href="/eliminator/today">Back to today</PrimaryLink>
          <Link href="/eliminator/progress" className="inline-flex min-h-12 items-center text-base underline">See progress</Link>
        </div>
      </Page>
    );
  }

  if (!item) return null;
  const speaking = speakIds.includes(item.id);
  const minutes = String(Math.floor(left / 60));
  const seconds = String(left % 60).padStart(2, "0");

  return (
    <Page title={kind === "baseline" ? "Baseline" : kind === "drill" ? "Today's drill" : "Practice"}>
      <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
        <span>Card {index + 1} of {items.length}</span>
        {kind === "drill" ? <span aria-hidden="true">{minutes}:{seconds}</span> : null}
      </div>
      {kind === "drill" && left === 0 ? <Muted>Five minutes. Finish this card, or stop here. No is fine.</Muted> : null}
      <section className="rounded-3xl border border-border bg-card p-4">
        <p className="text-sm text-muted-foreground">{item.family}</p>
        <p className="mt-2 text-xl leading-snug">{item.objection}</p>
        <button type="button" className="mt-3 min-h-11 text-sm underline" onClick={() => speakObjection(item.objection)}>
          Hear it
        </button>
        <p className="sr-only">The objection is also written above, so you do not have to rely on the voice.</p>
      </section>
      {speaking ? (
        <SpeakBox
          modelAnswer={item.bestResponse}
          onScored={(score) => {
            gym.update((state) =>
              recordSpoken(state, {
                objectionId: item.id,
                family: item.family,
                transcript: score.transcript,
                score: score.card,
                today: gym.today,
                families: gym.groups,
              }),
            );
            gradeSpoken(score.card.total);
          }}
        />
      ) : null}
      {!speaking && !revealed ? (
        <div className="flex flex-col gap-3" role="group" aria-label="Answer choices">
          {order.map((choice, choiceIndex) => (
            <SecondaryButton key={choice.key} pressed={picked === choice.key} onClick={() => setPicked(choice.key)}>
              <span className="text-left leading-snug">{choiceIndex + 1}. {choice.text}</span>
            </SecondaryButton>
          ))}
        </div>
      ) : null}
      {!speaking && picked && !revealed ? (
        <fieldset className="flex flex-col gap-3">
          <legend className="text-lg font-medium">How sure were you?</legend>
          {(["guessing", "fairly_sure", "certain"] as const).map((confidence) => (
            <SecondaryButton key={confidence} onClick={() => grade(confidence)}>
              {CONFIDENCE_LABEL[confidence]}
            </SecondaryButton>
          ))}
        </fieldset>
      ) : null}
      {revealed ? (
        <section className="flex flex-col gap-3">
          <p className="text-lg">Level {revealed.from} → {revealed.to}. Certain and right moves up. Fairly sure or Guessing stays. A miss returns to level 1.</p>
          <p className="rounded-2xl bg-secondary px-3 py-2 text-base">{item.hiddenConcern}</p>
          <ul className="flex flex-col gap-3">
            {order.map((choice) => (
              <li key={choice.key} className="rounded-2xl border border-border p-3">
                <p className="text-sm font-medium">{choice.isBest ? "Best answer" : TRAP_LABEL[choice.trap ?? "generic"]}</p>
                <p className="mt-1 leading-snug">{choice.text}</p>
                <p className="mt-2 text-sm leading-snug text-muted-foreground">{choice.rationale}</p>
              </li>
            ))}
          </ul>
          <button type="button" className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-primary px-4 text-base font-medium text-primary-foreground" onClick={advance}>
            {index + 1 >= items.length ? "See the summary" : "Next card"}
          </button>
        </section>
      ) : null}
    </Page>
  );
}
