"use client";

import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { DIFFICULTY_LABEL, INDUSTRY_LABEL } from "@/lib/eliminator/copy";
import { masterySnapshot } from "@/lib/eliminator/gamification";
import type { Difficulty, Industry } from "@/lib/eliminator/types";
import { useGym } from "@/components/eliminator/shell";
import { controlClass, Page } from "@/components/eliminator/ui";

function LibraryBody() {
  const gym = useGym();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [family, setFamily] = useState(params.get("family") ?? "");
  const [industry, setIndustry] = useState(params.get("industry") ?? "");
  const [difficulty, setDifficulty] = useState(params.get("difficulty") ?? "");
  const [favorites, setFavorites] = useState(params.get("fav") === "1");
  const snap = useMemo(() => masterySnapshot(gym.groups, gym.state.mastery), [gym.groups, gym.state.mastery]);

  const list = gym.summaries.filter((item) => {
    if (!item.objection) return false;
    if (family && item.family !== family) return false;
    if (industry && !item.industries.includes(industry)) return false;
    if (difficulty && String(item.difficulty) !== difficulty) return false;
    if (favorites && !gym.state.profile?.favorites.includes(item.id)) return false;
    if (query && !`${item.objection} ${item.id}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });
  const customs = gym.state.custom.filter((item) => {
    if (family && item.family !== family) return false;
    if (query && !item.objection.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <Page title="Library" lede="Twenty-five families. Search, then rehearse one card at a time.">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm">
          Search
          <input value={query} onChange={(event) => setQuery(event.target.value)} className={controlClass} placeholder="Price, spouse, cruise…" />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Family
          <select value={family} onChange={(event) => setFamily(event.target.value)} className={controlClass}>
            <option value="">All you can open</option>
            {gym.families.map((item) => (
              <option key={item.code} value={item.code}>{item.name}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Industry
          <select value={industry} onChange={(event) => setIndustry(event.target.value)} className={controlClass}>
            <option value="">Any</option>
            {Object.entries(INDUSTRY_LABEL).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Difficulty
          <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)} className={controlClass}>
            <option value="">Any</option>
            <option value="1">Easy</option>
            <option value="2">Medium</option>
            <option value="3">Hard</option>
          </select>
        </label>
      </div>
      <label className="flex min-h-12 items-center gap-3">
        <input type="checkbox" checked={favorites} onChange={(event) => setFavorites(event.target.checked)} />
        Saved only
      </label>
      <ul className="grid gap-3 sm:grid-cols-2">
        {gym.families.map((item) => {
          const ratio = snap.byFamily.find((row) => row.code === item.code)?.ratio ?? 0;
          return (
            <li key={item.code}>
              <Link href={`/eliminator/library/${item.code}`} className="block rounded-3xl border border-border bg-card p-4">
                <span className="text-sm text-muted-foreground">{item.code}{item.locked ? " · Pro" : ""}</span>
                <span className="mt-1 block font-heading text-2xl leading-tight">{item.name}</span>
                <span className="mt-2 block text-sm">{item.locked ? "Locked on Free" : `${Math.round(ratio * 100)}% mastery`}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <h2 className="font-heading text-2xl">Cards</h2>
      <ul className="flex flex-col gap-2">
        {list.map((item) => (
          <li key={item.id}>
            <Link href={`/eliminator/library/${item.family}/${item.id}`} className="block rounded-2xl border border-border px-3 py-3">
              <span className="text-sm text-muted-foreground">{item.id} · {DIFFICULTY_LABEL[item.difficulty as Difficulty]} · {item.industries.map((code) => INDUSTRY_LABEL[code as Industry] ?? code).join(", ")}</span>
              <span className="mt-1 block leading-snug">{item.objection}</span>
            </Link>
          </li>
        ))}
        {customs.map((item) => (
          <li key={item.id}>
            <Link href={`/eliminator/custom/${item.id}`} className="block rounded-2xl border border-border px-3 py-3">
              <span className="text-sm text-muted-foreground">{item.company ? "Company" : "Yours"} · {item.family}</span>
              <span className="mt-1 block leading-snug">{item.objection}</span>
            </Link>
          </li>
        ))}
      </ul>
      {!list.length && !customs.length ? <p>No cards match. Clear a filter, or the family may be on Pro.</p> : null}
    </Page>
  );
}

export default function LibraryPage() {
  return (
    <Suspense fallback={<Page title="Library"><p>Loading the library…</p></Page>}>
      <LibraryBody />
    </Suspense>
  );
}
