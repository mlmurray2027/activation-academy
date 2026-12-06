"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { Dumbbell, Library, Mic, TrendingUp } from "lucide-react";
import { unlockedFamilies } from "@/lib/eliminator/access";
import { localDate } from "@/lib/eliminator/dates";
import { parseState, type GymState } from "@/lib/eliminator/gym-state";
import type { FamilyCode, FamilySummary, ObjectionSummary } from "@/lib/eliminator/types";

const STORAGE = "oe-gym-v1";
const THEME_KEY = "oe-theme";

export type ThemeName = "light" | "dark" | "contrast";

export type FamilyView = FamilySummary & { locked: boolean };

type GymValue = {
  ready: boolean;
  state: GymState;
  today: string;
  summaries: ObjectionSummary[];
  families: FamilyView[];
  groups: { code: FamilyCode; ids: string[] }[];
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  update: (fn: (state: GymState) => GymState) => void;
};

const GymContext = createContext<GymValue | null>(null);

export function useGym(): GymValue {
  const value = useContext(GymContext);
  if (!value) throw new Error("useGym must be used inside the eliminator shell");
  return value;
}

function applyTheme(theme: ThemeName) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("oe-contrast", theme === "contrast");
}

function writeAccessCookies(state: GymState) {
  const open = unlockedFamilies(state.profile);
  const openValue = open ? open.join(",") : "all";
  const plan = state.profile?.plan ?? "free";
  document.cookie = `oe_open=${openValue}; path=/; max-age=31536000; samesite=lax`;
  document.cookie = `oe_plan=${plan}; path=/; max-age=31536000; samesite=lax`;
}

const listeners = new Set<() => void>();
let memory: GymState | null = null;

function readGym(): GymState {
  if (memory) return memory;
  if (typeof window === "undefined") return parseState(null);
  memory = parseState(localStorage.getItem(STORAGE));
  return memory;
}

function writeGym(next: GymState) {
  memory = next;
  localStorage.setItem(STORAGE, JSON.stringify(next));
  writeAccessCookies(next);
  listeners.forEach((listener) => listener());
}

function subscribeGym(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readTheme(): ThemeName {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem(THEME_KEY);
  return stored === "dark" || stored === "contrast" ? stored : "light";
}

const themeListeners = new Set<() => void>();
function subscribeTheme(listener: () => void) {
  themeListeners.add(listener);
  return () => themeListeners.delete(listener);
}

function readToday(): string {
  return typeof window === "undefined" ? "" : localDate();
}

function subscribeToday(listener: () => void) {
  const id = window.setInterval(listener, 60_000);
  return () => window.clearInterval(id);
}

const NAV = [
  { href: "/eliminator/today", label: "Today", icon: Dumbbell },
  { href: "/eliminator/library", label: "Library", icon: Library },
  { href: "/eliminator/practice", label: "Practice", icon: Mic },
  { href: "/eliminator/progress", label: "Progress", icon: TrendingUp },
];

export function Shell({
  children,
  summaries,
  families,
  openKey,
}: {
  children: React.ReactNode;
  summaries: ObjectionSummary[];
  families: FamilyView[];
  openKey: string;
}) {
  const path = usePathname();
  const router = useRouter();
  const state = useSyncExternalStore(subscribeGym, readGym, () => parseState(null));
  const today = useSyncExternalStore(subscribeToday, readToday, () => "");
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light" as ThemeName);
  const ready = today !== "";

  useEffect(() => {
    applyTheme(theme);
    if (ready) writeAccessCookies(state);
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/eliminator/sw.js").catch(() => undefined);
    }
  }, [theme, ready, state]);

  const update = useCallback((fn: (current: GymState) => GymState) => {
    const current = readGym();
    const next = fn(current);
    const last = next.attempts.at(-1);
    const prev = current.attempts.at(-1);
    writeGym(next);
    if (last && last.id !== prev?.id) {
      const mastery = next.mastery[last.objectionId];
      void fetch("/api/progress", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          profile: next.profile,
          attempt: last,
          mastery: mastery ? { level: mastery.level, due: mastery.due } : undefined,
        }),
      }).catch(() => undefined);
    }
  }, []);

  const setTheme = useCallback((next: ThemeName) => {
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
    themeListeners.forEach((listener) => listener());
  }, []);

  useEffect(() => {
    if (!ready) return;
    const open = unlockedFamilies(state.profile);
    const expected = open ? open.join(",") : "all";
    writeAccessCookies(state);
    if (openKey !== expected) router.refresh();
  }, [openKey, ready, router, state]);

  const groups = useMemo(
    () => families.map((family) => ({ code: family.code, ids: family.objectionIds })),
    [families],
  );

  const bare = path.startsWith("/eliminator/unlock");
  const value: GymValue = { ready, state, today, summaries, families, groups, theme, setTheme, update };

  return (
    <GymContext.Provider value={value}>
      <div className="oe min-h-dvh">
        <a
          href="#oe-main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-xl focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        {bare ? null : (
          <header className="border-b border-border">
            <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4 py-3">
              <Link href="/eliminator" className="min-w-0">
                <span className="block font-heading text-xl leading-none">Objection Eliminator</span>
                <span className="mt-1 block truncate text-sm text-muted-foreground">
                  {state.profile ? `${state.profile.streak || 0}-day streak` : "Five quiet minutes"}
                </span>
              </Link>
              <div className="flex items-center gap-2">
                <Link href="/eliminator/account" className="min-h-11 rounded-xl px-2 text-sm underline-offset-4 hover:underline">
                  {state.profile?.displayName || "Account"}
                </Link>
                <button
                  type="button"
                  className="min-h-11 rounded-xl border border-border px-3 text-sm"
                  onClick={() => setTheme(theme === "light" ? "dark" : theme === "dark" ? "contrast" : "light")}
                >
                  {theme === "light" ? "Light" : theme === "dark" ? "Dark" : "Contrast"}
                </button>
              </div>
            </div>
          </header>
        )}
        <main id="oe-main">{children}</main>
        {bare ? null : (
          <nav
            aria-label="Primary"
            className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            <ul className="mx-auto grid w-full max-w-3xl grid-cols-4">
              {NAV.map((item) => {
                const active = path === item.href || path.startsWith(`${item.href}/`);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-14 flex-col items-center justify-center gap-1 text-xs ${active ? "text-primary" : "text-muted-foreground"}`}
                    >
                      <Icon aria-hidden="true" className="size-5" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </GymContext.Provider>
  );
}
