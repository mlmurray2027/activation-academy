"use client";

import { useState } from "react";
import { PRICES } from "@/lib/eliminator/copy";
import { setPlan } from "@/lib/eliminator/gym-state";
import type { PlanId } from "@/lib/eliminator/types";
import { useGym } from "@/components/eliminator/shell";
import { Page, SecondaryButton } from "@/components/eliminator/ui";

const PLANS: { id: PlanId; name: string; price: string; points: string[] }[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    points: ["3 families", "Learn cards and multiple choice", "One daily drill, up to 4 cards"],
  },
  {
    id: "pro",
    name: "Pro",
    price: `${PRICES.proMonthly} or ${PRICES.proYearly}`,
    points: ["All 500 objections", "Say it out loud", "Spaced repetition", "Field log"],
  },
  {
    id: "team",
    name: "Team",
    price: PRICES.team,
    points: ["Up to 10 seats", "Leaderboard and a week victor", "Playlists and company objections"],
  },
];

export default function PricingPage() {
  const gym = useGym();
  const [todo, setTodo] = useState("");

  async function checkout(plan: PlanId) {
    if (plan === "free") {
      gym.update((state) => setPlan(state, "free"));
      setTodo("Free is on for this preview. No checkout.");
      return;
    }
    const response = await fetch("/api/checkout", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ plan }) });
    const data = (await response.json()) as { todo?: string };
    setTodo(data.todo || "Checkout isn't connected.");
  }

  return (
    <Page title="Plans" lede="Prices are for planning. This preview does not charge a card.">
      <div className="grid gap-3">
        {PLANS.map((plan) => (
          <article key={plan.id} className="rounded-3xl border border-border bg-card p-4">
            <h2 className="font-heading text-2xl">{plan.name}</h2>
            <p className="mt-1">{plan.price}</p>
            <ul className="mt-2 list-disc pl-5">{plan.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <div className="mt-3">
              <SecondaryButton onClick={() => checkout(plan.id)}>
                {plan.id === "free" ? "Use Free" : `Checkout ${plan.name}`}
              </SecondaryButton>
            </div>
          </article>
        ))}
      </div>
      {todo ? <p className="text-lg">{todo}</p> : null}
      <p className="text-sm text-muted-foreground">To look through Pro or Team in this private proof, use the plan switch on Account. That switch does not bill anyone.</p>
    </Page>
  );
}
