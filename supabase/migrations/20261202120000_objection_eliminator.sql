-- Objection Eliminator. Service-role seed writes the library.
-- Signed-in reps read the library and write only their own rows.

create extension if not exists pgcrypto;

create table if not exists public.families (
  code text primary key,
  name text not null,
  root_cause text not null,
  what_the_buyer_needs text not null,
  elim_empathize text not null,
  elim_locate text not null,
  elim_illuminate text not null,
  elim_move_forward text not null,
  coach_tip text not null,
  avoid text[] not null default '{}',
  sort int not null
);

create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid not null references auth.users (id) on delete cascade,
  invite_code text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.objections (
  id text primary key,
  family_code text not null references public.families (code),
  objection text not null,
  hidden_concern text not null,
  best_response text not null,
  follow_up_question text not null,
  difficulty int not null check (difficulty between 1 and 3),
  industries text[] not null default '{}',
  elim_beats text[] not null default '{}',
  coach_tip text not null default '',
  is_custom boolean not null default false,
  team_id uuid references public.teams (id) on delete cascade,
  created_by uuid references auth.users (id) on delete set null
);

create table if not exists public.choices (
  id text primary key,
  objection_id text not null references public.objections (id) on delete cascade,
  key text not null check (key in ('A', 'B', 'C', 'D')),
  text text not null,
  is_best boolean not null default false,
  trap text,
  rationale text not null
);

create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  industry text not null default 'general',
  experience text not null default 'new',
  role text not null default 'rep' check (role in ('rep', 'leader')),
  plan text not null default 'free' check (plan in ('free', 'pro', 'team')),
  team_id uuid references public.teams (id) on delete set null,
  weakest text[] not null default '{}',
  xp int not null default 0,
  streak int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  objection_id text not null,
  mode text not null check (mode in ('learn', 'multiple_choice', 'speak', 'roleplay')),
  choice_id text,
  correct boolean,
  confidence text,
  transcript text,
  scores jsonb,
  total int,
  created_at timestamptz not null default now()
);

create table if not exists public.mastery (
  user_id uuid not null references auth.users (id) on delete cascade,
  objection_id text not null,
  level int not null default 1 check (level between 1 and 5),
  due_at date not null,
  streak int not null default 0,
  last_result text,
  updated_at timestamptz not null default now(),
  primary key (user_id, objection_id)
);

create table if not exists public.field_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  objection_id text,
  objection_text text not null,
  outcome text not null check (outcome in ('closed', 'follow-up', 'lost')),
  note text not null default '',
  happened_on date not null
);

create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams (id) on delete cascade,
  family_code text not null references public.families (code),
  due_on date
);

alter table public.families enable row level security;
alter table public.teams enable row level security;
alter table public.objections enable row level security;
alter table public.choices enable row level security;
alter table public.profiles enable row level security;
alter table public.attempts enable row level security;
alter table public.mastery enable row level security;
alter table public.field_log enable row level security;
alter table public.journal_entries enable row level security;
alter table public.assignments enable row level security;

create policy "library families are readable" on public.families for select using (true);
create policy "library objections are readable" on public.objections for select using (is_custom = false or created_by = auth.uid());
create policy "library choices are readable" on public.choices for select using (true);

create policy "own profile" on public.profiles for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own attempts" on public.attempts for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own mastery" on public.mastery for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own field log" on public.field_log for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own journal" on public.journal_entries for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "team members read team" on public.teams for select using (owner_id = auth.uid());
create policy "owner writes team" on public.teams for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "owner reads assignments" on public.assignments for select using (
  exists (select 1 from public.teams t where t.id = team_id and t.owner_id = auth.uid())
);
create policy "owner writes assignments" on public.assignments for all using (
  exists (select 1 from public.teams t where t.id = team_id and t.owner_id = auth.uid())
) with check (
  exists (select 1 from public.teams t where t.id = team_id and t.owner_id = auth.uid())
);
