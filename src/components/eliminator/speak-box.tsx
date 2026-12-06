"use client";

import { useState } from "react";
import type { ScoreCard } from "@/lib/eliminator/score";
import { METHOD } from "@/lib/eliminator/copy";
import { PrimaryButton, SecondaryButton } from "./ui";

type RecognitionCtor = new () => {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const host = window as Window & { webkitSpeechRecognition?: RecognitionCtor; SpeechRecognition?: RecognitionCtor };
  return host.SpeechRecognition ?? host.webkitSpeechRecognition ?? null;
}

export function SpeakBox({
  modelAnswer,
  initialTranscript = "",
  onScored,
}: {
  modelAnswer: string;
  initialTranscript?: string;
  onScored: (result: { transcript: string; card: ScoreCard; source: "mock" | "claude" }) => void;
}) {
  const [transcript, setTranscript] = useState(initialTranscript);
  const [hearing, setHearing] = useState(false);
  const [status, setStatus] = useState("");
  const [card, setCard] = useState<(ScoreCard & { source?: string }) | null>(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const canHear = recognitionCtor() !== null;

  function listen() {
    const Ctor = recognitionCtor();
    if (!Ctor) {
      setStatus("This browser can't hear you yet. Type what you would say, and we'll score the words.");
      return;
    }
    const rec = new Ctor();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (event) => {
      let text = "";
      for (let i = 0; i < event.results.length; i += 1) text += event.results[i]?.[0]?.transcript ?? "";
      setTranscript(text.trim());
    };
    rec.onerror = () => {
      setHearing(false);
      setStatus("The microphone didn't come through. Type the answer instead. It scores the same way.");
    };
    rec.onend = () => setHearing(false);
    setHearing(true);
    setStatus("Listening…");
    try {
      rec.start();
    } catch {
      setHearing(false);
      setStatus("The microphone didn't start. Type the answer instead.");
    }
  }

  async function score() {
    const text = transcript.trim();
    if (!text) {
      setStatus("Say or type an answer first.");
      return;
    }
    setBusy(true);
    setStatus("");
    try {
      const response = await fetch("/api/score", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ transcript: text, modelAnswer }),
      });
      const data = (await response.json()) as ScoreCard & { source?: "mock" | "claude"; error?: string };
      if (!response.ok) {
        setStatus(data.error || "Scoring didn't finish. Try once more.");
        return;
      }
      setCard(data);
      if (!sent) {
        setSent(true);
        onScored({ transcript: text, card: data, source: data.source === "claude" ? "claude" : "mock" });
      }
    } catch {
      setStatus("Scoring didn't finish. Check the connection and try once more.");
    } finally {
      setBusy(false);
    }
  }

  const beats = [
    ["Empathize", card?.empathize],
    ["Locate", card?.locate],
    ["Illuminate", card?.illuminate],
    ["Move forward", card?.move_forward],
    ["Clarity", card?.clarity],
  ] as const;

  return (
    <section className="flex flex-col gap-3">
      <p className="text-base leading-snug">
        {canHear
          ? "Say the answer out loud, or type it if speaking isn't handy."
          : "This browser can't hear you yet. Type what you would say. We'll score the words the same way."}
      </p>
      {canHear ? (
        <SecondaryButton onClick={listen} disabled={hearing}>
          {hearing ? "Listening…" : "Start speaking"}
        </SecondaryButton>
      ) : null}
      <label className="flex flex-col gap-2">
        <span className="font-medium">Your answer</span>
        <textarea
          value={transcript}
          onChange={(event) => setTranscript(event.target.value)}
          rows={5}
          className="rounded-2xl border border-border bg-card p-3 text-base leading-snug"
          aria-live="polite"
        />
      </label>
      <PrimaryButton onClick={score} disabled={busy}>{busy ? "Scoring…" : "Score this answer"}</PrimaryButton>
      {status ? <p className="text-base">{status}</p> : null}
      {card ? (
        <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-4">
          <p className="font-heading text-3xl">{card.total}<span className="text-lg text-muted-foreground"> / 10</span></p>
          <p className="text-sm text-muted-foreground">{card.source === "claude" ? "Scored with Claude." : "Scored with the built-in rubric. Add an API key later for Claude."}</p>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {beats.map(([name, value]) => (
              <li key={name} className="rounded-xl border border-border px-2 py-2">{name}: {value ?? 0}/2</li>
            ))}
          </ul>
          <div>
            <h3 className="font-medium">What landed</h3>
            <ul className="mt-1 list-disc pl-5">{card.strengths.map((line) => <li key={line}>{line}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-medium">One thing to change</h3>
            <ul className="mt-1 list-disc pl-5">{card.improve.map((line) => <li key={line}>{line}</li>)}</ul>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <h3 className="font-medium">What you said</h3>
              <p className="mt-1 leading-snug">{transcript}</p>
            </div>
            <div>
              <h3 className="font-medium">A model answer</h3>
              <p className="mt-1 leading-snug">{modelAnswer}</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">8 or more moves the card up. 5 to 7 keeps it. Under 5 sends it back to level 1. {METHOD.map((step) => step.name).join(", ")}.</p>
        </div>
      ) : null}
    </section>
  );
}
