"use client";

import { useState } from "react";
import { canUseFieldLog } from "@/lib/eliminator/access";
import { closingRatio } from "@/lib/eliminator/gamification";
import { addField } from "@/lib/eliminator/gym-state";
import { useGym } from "@/components/eliminator/shell";
import { controlClass, LockedNote, Page, PrimaryButton } from "@/components/eliminator/ui";

export default function FieldPage() {
  const gym = useGym();
  const [text, setText] = useState("");
  const [outcome, setOutcome] = useState<"closed" | "follow-up" | "lost">("follow-up");
  const [note, setNote] = useState("");
  if (!gym.ready) return <Page title="Field log"><p>Loading…</p></Page>;
  if (!canUseFieldLog(gym.state.profile?.plan ?? "free")) {
    return <LockedNote title="Field log" body="Log real conversations and see your own closing ratio on Pro. Nothing here is an earnings claim." />;
  }
  const ratio = closingRatio(gym.state.field);
  return (
    <Page title="Field log" lede="After a real conversation, write what you heard and how it ended. This is your ratio, not a promise.">
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (!text.trim() || !gym.today) return;
          gym.update((state) => addField(state, { objectionText: text.trim(), objectionId: null, outcome, note, happenedOn: gym.today }, gym.groups));
          setText("");
          setNote("");
        }}
      >
        <label className="flex flex-col gap-2">What they said
          <textarea value={text} onChange={(event) => setText(event.target.value)} rows={3} className="rounded-2xl border border-border bg-card p-3 text-base" required />
        </label>
        <label className="flex flex-col gap-2">Outcome
          <select value={outcome} onChange={(event) => setOutcome(event.target.value as typeof outcome)} className={controlClass}>
            <option value="closed">Closed</option>
            <option value="follow-up">Follow-up</option>
            <option value="lost">Lost</option>
          </select>
        </label>
        <label className="flex flex-col gap-2">Note
          <input value={note} onChange={(event) => setNote(event.target.value)} className={controlClass} />
        </label>
        <PrimaryButton type="submit">Save the conversation</PrimaryButton>
      </form>
      <p className="text-lg">{ratio.closed} of {ratio.total} closed{ratio.total ? ` (${Math.round(ratio.ratio * 100)}%)` : ""}.</p>
      {ratio.earlier !== null && ratio.later !== null ? (
        <p>Earlier: {Math.round(ratio.earlier * 100)}%. Lately: {Math.round(ratio.later * 100)}%.</p>
      ) : (
        <p className="text-muted-foreground">Log at least four conversations and a before-and-after ratio will appear.</p>
      )}
      <ul className="flex flex-col gap-2">
        {gym.state.field.slice().reverse().map((entry) => (
          <li key={entry.id} className="rounded-2xl border border-border px-3 py-3">
            <span className="text-sm text-muted-foreground">{entry.happenedOn} · {entry.outcome}</span>
            <p className="mt-1">{entry.objectionText}</p>
            {entry.note ? <p className="text-sm text-muted-foreground">{entry.note}</p> : null}
          </li>
        ))}
      </ul>
    </Page>
  );
}
