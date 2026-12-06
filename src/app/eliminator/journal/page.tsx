"use client";

import { useState } from "react";
import { addJournal } from "@/lib/eliminator/gym-state";
import { useGym } from "@/components/eliminator/shell";
import { Page, PrimaryButton } from "@/components/eliminator/ui";

export default function JournalPage() {
  const gym = useGym();
  const [body, setBody] = useState("");
  return (
    <Page title="Success diary" lede="A few lines on what went well, or what you want to remember. No score.">
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (!body.trim() || !gym.today) return;
          gym.update((state) => addJournal(state, { body: body.trim(), at: `${gym.today}T12:00:00` }, gym.groups));
          setBody("");
        }}
      >
        <label className="flex flex-col gap-2">Today
          <textarea value={body} onChange={(event) => setBody(event.target.value)} rows={4} className="rounded-2xl border border-border bg-card p-3 text-base" required />
        </label>
        <PrimaryButton type="submit">Save the entry</PrimaryButton>
      </form>
      <ul className="flex flex-col gap-2">
        {gym.state.journal.slice().reverse().map((entry) => (
          <li key={entry.id} className="rounded-2xl border border-border px-3 py-3">
            <span className="text-sm text-muted-foreground">{entry.at.slice(0, 10)}</span>
            <p className="mt-1 whitespace-pre-wrap">{entry.body}</p>
          </li>
        ))}
      </ul>
    </Page>
  );
}
