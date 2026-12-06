"use client";

import Link from "next/link";
import { BADGE_COPY } from "@/lib/eliminator/copy";
import { accuracyWindow, masterySnapshot, warriorTitle, weakestObjections } from "@/lib/eliminator/gamification";
import { useGym } from "@/components/eliminator/shell";
import { Page } from "@/components/eliminator/ui";

export default function ProgressPage() {
  const gym = useGym();
  if (!gym.ready) return <Page title="Progress"><p>Loading…</p></Page>;
  const snap = masterySnapshot(gym.groups, gym.state.mastery);
  const title = warriorTitle(snap);
  const windowRows = gym.today ? accuracyWindow(gym.state.attempts, gym.today) : [];
  const answered = windowRows.reduce((sum, row) => sum + row.total, 0);
  const correct = windowRows.reduce((sum, row) => sum + row.correct, 0);
  const weak = weakestObjections(
    gym.summaries.filter((item) => item.objection).map((item) => ({ id: item.id, family: item.family, objection: item.objection })),
    gym.state.mastery,
  );
  return (
    <Page title="Progress" lede={`${title}. ${gym.state.profile?.xp ?? 0} XP.`}>
      <p className="text-lg">{gym.state.profile?.streak ?? 0}-day streak. Longest is {gym.state.profile?.longestStreak ?? 0}.</p>
      <p>Last 30 days: {correct} of {answered} scored answers were on the best path.</p>
      <div className="flex h-24 items-end gap-1" aria-hidden="true">
        {windowRows.map((row) => (
          <span
            key={row.date}
            className="w-full rounded-sm bg-primary/80"
            style={{ height: row.total ? `${Math.max(8, (row.correct / row.total) * 100)}%` : "4px", opacity: row.total ? 1 : 0.25 }}
          />
        ))}
      </div>
      <h2 className="font-heading text-2xl">Families</h2>
      <ul className="flex flex-col gap-2">
        {gym.families.map((family) => {
          const row = snap.byFamily.find((item) => item.code === family.code);
          return (
            <li key={family.code}>
              <Link href={`/eliminator/library/${family.code}`} className="block">
                <span className="flex justify-between text-sm"><span>{family.name}</span><span>{family.locked ? "Pro" : `${Math.round((row?.ratio ?? 0) * 100)}%`}</span></span>
                <span className="mt-1 block h-2 rounded-full bg-secondary">
                  <span className="block h-2 rounded-full bg-primary" style={{ width: `${Math.round((row?.ratio ?? 0) * 100)}%` }} />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <h2 className="font-heading text-2xl">Weakest five</h2>
      {weak.length ? (
        <ul className="flex flex-col gap-2">
          {weak.map((item) => (
            <li key={item.id}>
              <Link href={`/eliminator/practice/quiz?kind=practice&ids=${item.id}`} className="block rounded-2xl border border-border px-3 py-3">
                Level {item.level}. {item.objection}
              </Link>
            </li>
          ))}
        </ul>
      ) : <p>Practice a few cards and the weakest five will show up here.</p>}
      <h2 className="font-heading text-2xl">Badges</h2>
      <ul className="grid grid-cols-2 gap-2">
        {Object.entries(BADGE_COPY).map(([id, badge]) => {
          const earned = gym.state.profile?.badges.includes(id);
          return (
            <li key={id} className={`rounded-2xl border px-3 py-2 text-sm ${earned ? "border-primary" : "border-border opacity-60"}`}>
              <span className="block font-medium">{badge.name}</span>
              <span>{badge.detail}</span>
            </li>
          );
        })}
      </ul>
      <nav className="flex flex-col gap-2 text-base">
        <Link className="underline" href="/eliminator/progress/habits">Habit report</Link>
        <Link className="underline" href="/eliminator/field">Field log</Link>
        <Link className="underline" href="/eliminator/journal">Success diary</Link>
        <Link className="underline" href="/eliminator/team">Team</Link>
      </nav>
    </Page>
  );
}
