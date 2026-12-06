"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TRAP_LABEL } from "@/lib/eliminator/copy";
import { addCustom } from "@/lib/eliminator/gym-state";
import { FAMILY_CODES, TRAPS, type FamilyCode, type Trap } from "@/lib/eliminator/types";
import { useGym } from "@/components/eliminator/shell";
import { controlClass, LockedNote, Page, PrimaryButton } from "@/components/eliminator/ui";

export default function CustomPage() {
  const gym = useGym();
  const router = useRouter();
  const [family, setFamily] = useState<FamilyCode>("THK");
  const [objection, setObjection] = useState("");
  const [hidden, setHidden] = useState("");
  const [best, setBest] = useState("");
  const [follow, setFollow] = useState("");
  const [company, setCompany] = useState(false);
  const [wrongs, setWrongs] = useState([
    { trap: "argues" as Trap, text: "", rationale: "" },
    { trap: "pressure" as Trap, text: "", rationale: "" },
    { trap: "accepts_stall" as Trap, text: "", rationale: "" },
  ]);
  if (!gym.ready) return <Page title="Your objections"><p>Loading…</p></Page>;
  const plan = gym.state.profile?.plan ?? "free";
  if (plan === "free") {
    return <LockedNote title="Your objections" body="Custom cards and company answers are on Pro and Team. Free stays with the three open families." />;
  }
  return (
    <Page title="Your objections" lede="Add a card your team actually hears. Three tempting wrong answers turn it into multiple choice.">
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          const id = `CUS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
          const filled = wrongs.filter((wrong) => wrong.text.trim() && wrong.rationale.trim());
          gym.update((state) => addCustom(state, {
            id,
            family,
            objection: objection.trim(),
            hiddenConcern: hidden.trim(),
            bestResponse: best.trim(),
            followUpQuestion: follow.trim(),
            company: company && plan === "team",
            wrongs: filled,
          }));
          router.push(`/eliminator/custom/${id}`);
        }}
      >
        <label className="flex flex-col gap-2">Family
          <select value={family} onChange={(event) => setFamily(event.target.value as FamilyCode)} className={controlClass}>
            {FAMILY_CODES.map((code) => <option key={code} value={code}>{gym.families.find((item) => item.code === code)?.name ?? code}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-2">Objection
          <textarea required value={objection} onChange={(event) => setObjection(event.target.value)} rows={2} className="rounded-2xl border border-border bg-card p-3" />
        </label>
        <label className="flex flex-col gap-2">Hidden concern
          <textarea required value={hidden} onChange={(event) => setHidden(event.target.value)} rows={2} className="rounded-2xl border border-border bg-card p-3" />
        </label>
        <label className="flex flex-col gap-2">Best response
          <textarea required value={best} onChange={(event) => setBest(event.target.value)} rows={4} className="rounded-2xl border border-border bg-card p-3" />
        </label>
        <label className="flex flex-col gap-2">Follow-up question
          <input value={follow} onChange={(event) => setFollow(event.target.value)} className={controlClass} />
        </label>
        {plan === "team" ? (
          <label className="flex min-h-12 items-center gap-3">
            <input type="checkbox" checked={company} onChange={(event) => setCompany(event.target.checked)} />
            Company objection, shared on this roster
          </label>
        ) : null}
        {wrongs.map((wrong, index) => (
          <fieldset key={index} className="flex flex-col gap-2 rounded-2xl border border-border p-3">
            <legend>Wrong answer {index + 1}</legend>
            <select
              value={wrong.trap}
              onChange={(event) => setWrongs((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, trap: event.target.value as Trap } : item))}
              className={controlClass}
            >
              {TRAPS.map((trap) => <option key={trap} value={trap}>{TRAP_LABEL[trap]}</option>)}
            </select>
            <textarea value={wrong.text} onChange={(event) => setWrongs((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, text: event.target.value } : item))} rows={3} className="rounded-2xl border border-border bg-card p-3" placeholder="A tempting answer, as long as the best one" />
            <input value={wrong.rationale} onChange={(event) => setWrongs((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, rationale: event.target.value } : item))} className={controlClass} placeholder="Why it falls short" />
          </fieldset>
        ))}
        <PrimaryButton type="submit">Save the card</PrimaryButton>
      </form>
    </Page>
  );
}
