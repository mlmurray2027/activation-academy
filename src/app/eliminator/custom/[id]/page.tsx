"use client";

import { useParams } from "next/navigation";
import { METHOD } from "@/lib/eliminator/copy";
import { useGym } from "@/components/eliminator/shell";
import { Page, PrimaryLink } from "@/components/eliminator/ui";

export default function CustomDetailPage() {
  const params = useParams<{ id: string }>();
  const gym = useGym();
  const item = gym.state.custom.find((entry) => entry.id === params.id);
  if (!gym.ready) return <Page title="Your card"><p>Loading…</p></Page>;
  if (!item) return <Page title="Your card"><p>That card is not on this device.</p></Page>;
  return (
    <Page title={item.company ? "Company card" : "Your card"} lede={item.family}>
      <p className="text-xl leading-snug">{item.objection}</p>
      <p>{item.hiddenConcern}</p>
      <p className="leading-snug">{item.bestResponse}</p>
      {item.followUpQuestion ? <p>Follow-up: {item.followUpQuestion}</p> : null}
      <p className="text-sm text-muted-foreground">{METHOD.map((step) => step.name).join(" · ")}</p>
      {item.wrongs.length >= 3 ? (
        <PrimaryLink href={`/eliminator/practice/quiz?kind=practice&ids=${item.id}`}>Practice this choice</PrimaryLink>
      ) : (
        <p>Add three wrong answers on a new card if you want multiple choice. This one is for reading and saying.</p>
      )}
    </Page>
  );
}
