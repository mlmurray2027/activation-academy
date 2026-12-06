"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { METHOD } from "@/lib/eliminator/copy";
import { masterySnapshot } from "@/lib/eliminator/gamification";
import { useGym } from "@/components/eliminator/shell";
import { LockedNote, Page } from "@/components/eliminator/ui";

export default function FamilyPage() {
  const params = useParams<{ code: string }>();
  const gym = useGym();
  const family = gym.families.find((item) => item.code === params.code);
  if (!family) return <Page title="Family"><p>That family is not in the library.</p></Page>;
  if (family.locked) {
    return (
      <LockedNote
        title={family.name}
        body="Free includes three families. This playbook, and its twenty objections, open on Pro."
      />
    );
  }
  const ratio = masterySnapshot(gym.groups, gym.state.mastery).byFamily.find((row) => row.code === family.code);
  const beats = [family.elim.empathize, family.elim.locate, family.elim.illuminate, family.elim.moveForward];
  return (
    <Page title={family.name} lede={family.rootCause}>
      <p className="text-sm text-muted-foreground">{Math.round((ratio?.ratio ?? 0) * 100)}% mastery{ratio?.mastered ? " · Family mastered" : ""}</p>
      <section className="rounded-3xl border border-border bg-card p-4">
        <h2 className="font-medium">What the buyer needs</h2>
        <p className="mt-1 leading-snug">{family.whatTheBuyerNeeds}</p>
      </section>
      <ol className="flex flex-col gap-3">
        {METHOD.map((step, index) => (
          <li key={step.name} className="rounded-3xl border border-border p-4">
            <h2 className="font-medium">{step.name}</h2>
            <p className="mt-1 leading-snug">{beats[index]}</p>
          </li>
        ))}
      </ol>
      <section className="rounded-3xl bg-secondary p-4">
        <h2 className="font-medium">Coach tip</h2>
        <p className="mt-1 leading-snug">{family.coachTip}</p>
      </section>
      {family.avoid.length ? (
        <section>
          <h2 className="font-medium">Leave these out</h2>
          <ul className="mt-2 list-disc pl-5">{family.avoid.map((line) => <li key={line}>{line}</li>)}</ul>
        </section>
      ) : null}
      <h2 className="font-heading text-2xl">Objections</h2>
      <ul className="flex flex-col gap-2">
        {family.objectionIds.map((id) => {
          const summary = gym.summaries.find((item) => item.id === id);
          const level = gym.state.mastery[id]?.level;
          return (
            <li key={id}>
              <Link href={`/eliminator/library/${family.code}/${id}`} className="block rounded-2xl border border-border px-3 py-3">
                <span className="text-sm text-muted-foreground">{id}{level ? ` · level ${level}` : ""}</span>
                <span className="mt-1 block leading-snug">{summary?.objection}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Page>
  );
}
