export type GrowthInput = {
  starting: number;
  recruitsPerBuilder: number;
  activePercent: number;
  retentionPercent: number;
  months: number;
};

export const exampleInput: GrowthInput = {
  starting: 5,
  recruitsPerBuilder: 2,
  activePercent: 40,
  retentionPercent: 90,
  months: 12,
};

export function clampInput(input: GrowthInput): GrowthInput {
  const months = Math.round(bound(input.months, 1, 36));
  return {
    starting: Math.round(bound(input.starting, 1, 100000)),
    recruitsPerBuilder: round1(bound(input.recruitsPerBuilder, 0, 30)),
    activePercent: round1(bound(input.activePercent, 0, 100)),
    retentionPercent: round1(bound(input.retentionPercent, 0, 100)),
    months,
  };
}

/** People at month 0 through month N. New members join next month's base. */
export function project(input: GrowthInput): number[] {
  const safe = clampInput(input);
  const retention = safe.retentionPercent / 100;
  const active = safe.activePercent / 100;
  const series = [safe.starting];
  let current = safe.starting;
  for (let month = 0; month < safe.months; month += 1) {
    const retained = current * retention;
    const added = current * active * safe.recruitsPerBuilder;
    current = retained + added;
    series.push(current);
  }
  return series;
}

/** One person adds a fixed number each month. The organization does not duplicate. */
export function projectAddition(input: GrowthInput): number[] {
  const safe = clampInput(input);
  const retention = safe.retentionPercent / 100;
  const series = [safe.starting];
  let current = safe.starting;
  for (let month = 0; month < safe.months; month += 1) {
    current = current * retention + safe.recruitsPerBuilder;
    series.push(current);
  }
  return series;
}

export function people(value: number) {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.round(value));
}

export function grossAdds(series: number[], input: GrowthInput) {
  const safe = clampInput(input);
  const active = safe.activePercent / 100;
  let total = 0;
  for (let index = 0; index < series.length - 1; index += 1) {
    total += series[index] * active * safe.recruitsPerBuilder;
  }
  return total;
}

export function solveRecruits(input: GrowthInput, target: number) {
  const goal = Math.max(input.starting, target);
  let low = 0;
  let high = 30;
  for (let step = 0; step < 40; step += 1) {
    const mid = (low + high) / 2;
    const end = project({ ...input, recruitsPerBuilder: mid }).at(-1) ?? 0;
    if (end < goal) low = mid;
    else high = mid;
  }
  return round1(high);
}

export function solveActivity(input: GrowthInput, target: number) {
  const goal = Math.max(input.starting, target);
  let low = 0;
  let high = 100;
  for (let step = 0; step < 40; step += 1) {
    const mid = (low + high) / 2;
    const end = project({ ...input, activePercent: mid }).at(-1) ?? 0;
    if (end < goal) low = mid;
    else high = mid;
  }
  return round1(high);
}

export function solveRetention(input: GrowthInput, target: number) {
  const goal = Math.max(input.starting, target);
  let low = 0;
  let high = 100;
  for (let step = 0; step < 40; step += 1) {
    const mid = (low + high) / 2;
    const end = project({ ...input, retentionPercent: mid }).at(-1) ?? 0;
    if (end < goal) low = mid;
    else high = mid;
  }
  return round1(high);
}

export function conversationsRequired(input: GrowthInput, conversationsPerNewMember: number) {
  const series = project(input);
  const adds = grossAdds(series, input);
  const each = Math.max(1, conversationsPerNewMember);
  return {
    newMembers: people(adds),
    conversations: people(adds * each),
    perWeek: people((adds * each) / Math.max(1, (input.months * 52) / 12)),
  };
}

export function leadershipLayers(size: number, span: number) {
  const safeSpan = Math.max(2, Math.round(span));
  const layers: number[] = [];
  let remaining = Math.max(0, Math.round(size));
  while (remaining > safeSpan && layers.length < 5) {
    const leaders = Math.ceil(remaining / safeSpan);
    layers.push(leaders);
    remaining = leaders;
  }
  return layers;
}

export type CapacityStage = {
  name: string;
  at: number;
  month: number | null;
  note: string;
};

const stages = [
  { name: "Founder-led", at: 1, note: "You can still know every person and every problem." },
  { name: "Team leads", at: 8, note: "One person can no longer coach every builder. Name leads." },
  { name: "Managers", at: 40, note: "Leads need a manager. Standards have to be written down." },
  { name: "An executive layer", at: 150, note: "The organization needs a rhythm that does not depend on your presence." },
];

export function capacityPlan(series: number[]): CapacityStage[] {
  return stages.map((stage) => {
    const month = series.findIndex((value) => people(value) >= stage.at);
    return { ...stage, month: month === -1 ? null : month };
  });
}

export function delegationHours(founderHours: number, delegablePercent: number) {
  const hours = bound(founderHours, 0, 80);
  const rate = bound(delegablePercent, 0, 100) / 100;
  const reclaimed = hours * rate;
  return {
    reclaimed: round1(reclaimed),
    remains: round1(hours - reclaimed),
  };
}

export function economics(input: GrowthInput, revenuePerMember: number, costPerNewMember: number, monthlyOverhead: number) {
  const series = project(input);
  const adds = grossAdds(series, input);
  const end = series.at(-1) ?? input.starting;
  const revenue = end * Math.max(0, revenuePerMember);
  const cost = input.months * Math.max(0, monthlyOverhead) + adds * Math.max(0, costPerNewMember);
  return {
    end,
    monthlyRevenue: revenue,
    periodCost: cost,
    monthlyCostAtEnd: Math.max(0, monthlyOverhead) + (adds / Math.max(1, input.months)) * Math.max(0, costPerNewMember),
  };
}

function bound(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function round1(value: number) {
  return Math.round(value * 10) / 10;
}
