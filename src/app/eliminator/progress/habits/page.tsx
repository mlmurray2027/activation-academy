"use client";

import { TRAP_LABEL } from "@/lib/eliminator/copy";
import { habitCounts } from "@/lib/eliminator/gamification";
import type { Trap } from "@/lib/eliminator/types";
import { useGym } from "@/components/eliminator/shell";
import { Page } from "@/components/eliminator/ui";

export default function HabitsPage() {
  const gym = useGym();
  const rows = habitCounts(gym.state.attempts);
  const top = rows[0];
  return (
    <Page title="Habit report" lede="The traps you reach for when an answer misses. The point is to notice the pattern, not to scold it.">
      {top ? (
        <p className="text-lg">Most often: {TRAP_LABEL[top.trap as Trap] ?? top.trap}. It showed up {top.count} time{top.count === 1 ? "" : "s"}.</p>
      ) : (
        <p>Miss a few multiple-choice cards and this page will name the habit behind them.</p>
      )}
      <ul className="flex flex-col gap-2">
        {rows.map((row) => (
          <li key={row.trap} className="flex items-center justify-between rounded-2xl border border-border px-3 py-3">
            <span>{TRAP_LABEL[row.trap as Trap] ?? row.trap}</span>
            <span>{row.count}</span>
          </li>
        ))}
      </ul>
    </Page>
  );
}
