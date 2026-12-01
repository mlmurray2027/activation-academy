"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  capacityPlan,
  conversationsRequired,
  delegationHours,
  economics,
  exampleInput,
  grossAdds,
  leadershipLayers,
  people,
  project,
  projectAddition,
  solveActivity,
  solveRecruits,
  solveRetention,
  type GrowthInput,
} from "@/lib/growth";

const tools = [
  ["duplication", "Duplication"],
  ["reverse", "Reverse goal"],
  ["prospecting", "Prospecting"],
  ["conversion", "Conversion"],
  ["retention", "Retention"],
  ["pipeline", "Leadership pipeline"],
  ["economics", "Revenue and expense"],
  ["capacity", "Capacity"],
  ["delegation", "Delegation"],
  ["planner", "90-day planner"],
] as const;

type ToolId = (typeof tools)[number][0];

export function GrowthSimulator() {
  const [input, setInput] = useState<GrowthInput>(exampleInput);
  const [target, setTarget] = useState(1000);
  const [talksPerMember, setTalksPerMember] = useState(20);
  const [closeRate, setCloseRate] = useState(10);
  const [span, setSpan] = useState(8);
  const [revenueEach, setRevenueEach] = useState(50);
  const [costEach, setCostEach] = useState(25);
  const [overhead, setOverhead] = useState(2000);
  const [hours, setHours] = useState(50);
  const [delegable, setDelegable] = useState(40);
  const [builder, setBuilder] = useState("");
  const [aim, setAim] = useState("Build an organization that keeps growing when I am not in every conversation.");
  const [tool, setTool] = useState<ToolId>("duplication");
  const [showPlan, setShowPlan] = useState(false);

  const series = useMemo(() => project(input), [input]);
  const added = useMemo(() => projectAddition(input), [input]);
  const end = people(series.at(-1) ?? 0);
  const addedEnd = people(added.at(-1) ?? 0);
  const peak = Math.max(...series, 1);
  const marks = [4, 8, 12].filter((month) => month <= input.months);

  function set<K extends keyof GrowthInput>(key: K, value: number) {
    setInput((current) => ({ ...current, [key]: value }));
  }

  function reset() {
    setInput(exampleInput);
    setTarget(1000);
    setTalksPerMember(20);
    setCloseRate(10);
    setSpan(8);
    setShowPlan(false);
  }

  const improvedClose = Math.min(100, closeRate + 5);
  const baseRecruits = round1((20 * closeRate) / 100);
  const betterRecruits = round1((20 * improvedClose) / 100);
  const baseCloseEnd = people(project({ ...input, recruitsPerBuilder: baseRecruits }).at(-1) ?? 0);
  const betterCloseEnd = people(project({ ...input, recruitsPerBuilder: betterRecruits }).at(-1) ?? 0);
  const weakerRetention = Math.max(0, input.retentionPercent - 10);
  const retainedEnd = people(project({ ...input, retentionPercent: weakerRetention }).at(-1) ?? 0);
  const talks = conversationsRequired(input, talksPerMember);
  const layers = leadershipLayers(end, span);
  const money = economics(input, revenueEach, costEach, overhead);
  const time = delegationHours(hours, delegable);
  const stages = capacityPlan(series);
  const recruitsNeeded = solveRecruits(input, target);
  const activityNeeded = solveActivity(input, target);
  const retentionNeeded = solveRetention(input, target);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">Activating Your Next</p>
      <h1 className="mt-2 font-heading text-4xl sm:text-5xl">The Power of Multiplication</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Organizational Growth Simulator. This instrument stands outside the Academy. It shows the difference between adding people yourself and building people who build.
      </p>

      <section className="mt-8 rounded-xl border border-primary/40 bg-card p-5 sm:p-8">
        <p className="text-xs tracking-[0.18em] text-primary uppercase">Projected organization at month {input.months}</p>
        <p className="mt-2 font-heading text-6xl text-primary sm:text-7xl">{end.toLocaleString("en-US")}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Starting with {input.starting.toLocaleString("en-US")} people · Illustrative scenario
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label="Starting organization" value={input.starting} min={1} max={100000} step={1} onChange={(value) => set("starting", value)} />
          <Field label="New members per active builder / month" value={input.recruitsPerBuilder} min={0} max={20} step={0.5} onChange={(value) => set("recruitsPerBuilder", value)} />
          <Field label="Percentage actively building" value={input.activePercent} min={0} max={100} step={1} suffix="%" onChange={(value) => set("activePercent", value)} />
          <Field label="Monthly member retention" value={input.retentionPercent} min={0} max={100} step={1} suffix="%" onChange={(value) => set("retentionPercent", value)} />
          <Field label="Development period" value={input.months} min={1} max={36} step={1} suffix=" months" onChange={(value) => set("months", value)} />
        </div>
        <div className="mt-6 flex h-28 items-end gap-1">
          {series.slice(1).map((value, index) => (
            <div key={index} className="flex flex-1 flex-col items-center gap-1">
              <div className="w-full rounded-sm bg-primary" style={{ height: `${Math.max(4, (value / peak) * 100)}%` }} />
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {(marks.length ? marks : [input.months]).map((month) => (
            <div key={month} className="rounded-lg border border-border px-3 py-3">
              <p className="text-xs tracking-wide text-muted-foreground uppercase">Month {month}</p>
              <p className="font-heading text-2xl">{people(series[month] ?? 0).toLocaleString("en-US")}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Educational model. Each month the current organization is retained at the stated rate, and active builders in that group each add the stated number of new members. New members join the base the following month. Rates stay constant. No market saturation or capacity limits. Not a forecast or an earnings representation.
        </p>
        <Button variant="outline" className="mt-4" onClick={reset}>
          Reset simulation
        </Button>
      </section>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
        {tools.map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTool(id)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-sm ${tool === id ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <section className="mt-4 rounded-xl border border-border bg-card p-5 sm:p-6">
        {tool === "duplication" ? (
          <Block title="Duplication calculator" lesson="Addition is you, repeated. Multiplication is a standard other people can run.">
            <p>If only you add {input.recruitsPerBuilder} people a month, month {input.months} is {addedEnd.toLocaleString("en-US")}.</p>
            <p className="mt-2">If active builders duplicate, month {input.months} is {end.toLocaleString("en-US")}.</p>
          </Block>
        ) : null}
        {tool === "reverse" ? (
          <Block title="Reverse goal calculator" lesson="Start from the organization you want, then see which single rate would have to change.">
            <Field label="Desired organization" value={target} min={input.starting} max={1000000} step={50} onChange={setTarget} />
            <ul className="mt-4 space-y-2 text-sm">
              <li>New members per active builder: {recruitsNeeded}</li>
              <li>Percentage actively building: {activityNeeded}%</li>
              <li>Monthly retention: {retentionNeeded}%</li>
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">Each line holds the other rates where they are now and changes only one.</p>
          </Block>
        ) : null}
        {tool === "prospecting" ? (
          <Block title="Prospecting activity calculator" lesson="A target size is a number of conversations, not a mood.">
            <Field label="Conversations per new member" value={talksPerMember} min={1} max={200} step={1} onChange={setTalksPerMember} />
            <p className="mt-4 text-sm">About {talks.newMembers.toLocaleString("en-US")} new members enter across the period. That is {talks.conversations.toLocaleString("en-US")} conversations, near {talks.perWeek.toLocaleString("en-US")} a week across the whole active group.</p>
          </Block>
        ) : null}
        {tool === "conversion" ? (
          <Block title="Conversion simulator" lesson="A small change in how many conversations become members changes the whole curve.">
            <Field label="Current close rate" value={closeRate} min={1} max={80} step={1} suffix="%" onChange={setCloseRate} />
            <p className="mt-4 text-sm">Twenty conversations a month at {closeRate}% is {baseRecruits} new members per builder. Month {input.months}: {baseCloseEnd.toLocaleString("en-US")}.</p>
            <p className="mt-2 text-sm">The same twenty conversations at {improvedClose}% is {betterRecruits} new members per builder. Month {input.months}: {betterCloseEnd.toLocaleString("en-US")}.</p>
          </Block>
        ) : null}
        {tool === "retention" ? (
          <Block title="Retention calculator" lesson="People who leave take their future builders with them.">
            <p className="text-sm">At {input.retentionPercent}% retention, month {input.months} is {end.toLocaleString("en-US")}.</p>
            <p className="mt-2 text-sm">At {weakerRetention}% retention, the same building produces {retainedEnd.toLocaleString("en-US")}. The gap is {(end - retainedEnd).toLocaleString("en-US")} people.</p>
          </Block>
        ) : null}
        {tool === "pipeline" ? (
          <Block title="Leadership pipeline" lesson="Size without leaders is a crowd you still have to carry.">
            <Field label="People per leader" value={span} min={2} max={30} step={1} onChange={setSpan} />
            <p className="mt-4 text-sm">
              {layers.length
                ? layers.map((count, index) => `Layer ${index + 1}: ${count.toLocaleString("en-US")} leaders`).join(". ") + "."
                : "The organization still fits inside one leader’s span."}
            </p>
          </Block>
        ) : null}
        {tool === "economics" ? (
          <Block title="Revenue and expense simulator" lesson="Growth that ignores the cost of a new member will outrun the cash that pays for it.">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Illustrative value per member / month" value={revenueEach} min={0} max={10000} step={10} onChange={setRevenueEach} />
              <Field label="Cost to bring in one member" value={costEach} min={0} max={10000} step={5} onChange={setCostEach} />
              <Field label="Monthly overhead" value={overhead} min={0} max={1000000} step={100} onChange={setOverhead} />
            </div>
            <p className="mt-4 text-sm">End-of-period run rate: {money.monthlyRevenue.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })} a month if every member produced that value. Period cost of overhead plus new members: {money.periodCost.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}. This is arithmetic, not an earnings claim.</p>
          </Block>
        ) : null}
        {tool === "capacity" ? (
          <Block title="Organizational capacity" lesson="There is a size where more people require a different kind of management, not more of your personal hours.">
            <ul className="space-y-2 text-sm">
              {stages.map((stage) => (
                <li key={stage.name}>
                  <span className="text-primary">{stage.name}.</span> {stage.note}{" "}
                  {stage.month === null ? "This scenario does not reach that size." : `The scenario crosses it in month ${stage.month}.`}
                </li>
              ))}
            </ul>
          </Block>
        ) : null}
        {tool === "delegation" ? (
          <Block title="Delegation calculator" lesson="A founder who keeps every task keeps the organization at the size of one calendar.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Hours you work in a week" value={hours} min={1} max={80} step={1} onChange={setHours} />
              <Field label="Percent that someone else could own" value={delegable} min={0} max={100} step={5} suffix="%" onChange={setDelegable} />
            </div>
            <p className="mt-4 text-sm">{time.reclaimed} hours a week can move off your desk. {time.remains} hours stay with you: direction, standards, and the people who lead people.</p>
          </Block>
        ) : null}
        {tool === "planner" ? (
          <Block title="90-day growth planner" lesson="Turn the curve into a week someone can actually live.">
            <Ninety input={input} talksPerWeek={Math.max(1, Math.round(talks.perWeek / Math.max(1, people(series[0] * (input.activePercent / 100)))))} />
          </Block>
        ) : null}
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-3xl">Organizational Growth Blueprint</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          A reading of this scenario in eight parts. It stays on this device until you print or share it.
        </p>
        <label className="mt-4 block text-sm" htmlFor="builder">Your name</label>
        <input id="builder" value={builder} onChange={(event) => setBuilder(event.target.value)} className="mt-1 w-full max-w-md rounded-lg border border-input bg-transparent px-3 py-2" />
        <label className="mt-4 block text-sm" htmlFor="aim">The organization you are building</label>
        <textarea id="aim" value={aim} onChange={(event) => setAim(event.target.value)} className="mt-1 min-h-24 w-full rounded-lg border border-input bg-transparent px-3 py-2" />
        <Button className="mt-4" onClick={() => setShowPlan(true)}>
          Build the blueprint
        </Button>
        {showPlan ? (
          <article className="mt-6 space-y-6 rounded-xl border border-border bg-background p-5 sm:p-8" id="blueprint">
            <header>
              <p className="text-xs tracking-[0.18em] text-primary uppercase">Organizational Growth Blueprint</p>
              <h3 className="mt-2 font-heading text-3xl">{builder.trim() || "Builder"}, month {input.months}</h3>
            </header>
            <Part n="1" title="Executive summary">{aim} Starting from {input.starting.toLocaleString("en-US")} people, this illustration reaches {end.toLocaleString("en-US")} if {input.activePercent}% keep adding {input.recruitsPerBuilder} members a month and {input.retentionPercent}% stay.</Part>
            <Part n="2" title="Current structure">The starting count is the only structure the model knows. Name who already leads, who only produces, and who has not been asked to build.</Part>
            <Part n="3" title="Growth projection">Month 4 is {people(series[Math.min(4, input.months)]).toLocaleString("en-US")}. The end of the period is {end.toLocaleString("en-US")}. Personal addition, without duplication, ends at {addedEnd.toLocaleString("en-US")}.</Part>
            <Part n="4" title="Leadership infrastructure">{layers.length ? layers.map((count, index) => `Layer ${index + 1} needs about ${count.toLocaleString("en-US")} leaders at a span of ${span}.`).join(" ") : "One leader’s span still covers this scenario."}</Part>
            <Part n="5" title="Activity targets">About {talks.perWeek.toLocaleString("en-US")} conversations a week across the active group, using {talksPerMember} conversations per new member. Gross new members in the period: {people(grossAdds(series, input)).toLocaleString("en-US")}.</Part>
            <Part n="6" title="Retention and duplication">Dropping retention to {weakerRetention}% cuts the ending size to {retainedEnd.toLocaleString("en-US")}. Raising the close rate from {closeRate}% to {improvedClose}% moves the ending size from {baseCloseEnd.toLocaleString("en-US")} to {betterCloseEnd.toLocaleString("en-US")} at twenty conversations a builder.</Part>
            <Part n="7" title="Bottlenecks">{stages.filter((stage) => stage.month !== null && stage.at > 1).map((stage) => `${stage.name} arrives around month ${stage.month}.`).join(" ") || "This scenario stays inside a founder-led span."} The hours that can leave your week: {time.reclaimed}.</Part>
            <Part n="8" title="30, 60, and 90 days">
              <Ninety input={{ ...input, months: 3 }} talksPerWeek={talks.perWeek} />
            </Part>
            <p className="text-xs text-muted-foreground">Illustrative only. Not a forecast and not an earnings representation.</p>
            <Button variant="outline" onClick={() => window.print()}>Print this blueprint</Button>
          </article>
        ) : null}
      </section>
    </div>
  );
}

function Ninety({ input, talksPerWeek }: { input: GrowthInput; talksPerWeek: number }) {
  const series = project({ ...input, months: 3 });
  return (
    <div className="mt-2 grid gap-3 sm:grid-cols-3">
      {[30, 60, 90].map((day, index) => (
        <div key={day} className="rounded-lg border border-border px-3 py-3">
          <p className="text-xs tracking-wide text-muted-foreground uppercase">Day {day}</p>
          <p className="font-heading text-2xl">{people(series[index + 1] ?? 0).toLocaleString("en-US")}</p>
          <p className="text-xs text-muted-foreground">About {Math.max(1, Math.round(talksPerWeek))} conversations a week in this illustration.</p>
        </div>
      ))}
    </div>
  );
}

function Block({ title, lesson, children }: { title: string; lesson: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-heading text-2xl">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{lesson}</p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Part({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section>
      <h4 className="font-heading text-xl">{n}. {title}</h4>
      <div className="mt-2 text-sm leading-relaxed">{children}</div>
    </section>
  );
}

function Field({
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block text-sm">
      <span className="flex items-baseline justify-between gap-3">
        <span>{label}</span>
        <span className="text-primary">{value}{suffix ?? ""}</span>
      </span>
      <input
        className="mt-2 w-full accent-[hsl(37,67%,52%)]"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

function round1(value: number) {
  return Math.round(value * 10) / 10;
}
