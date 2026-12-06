"use client";

import { useState } from "react";
import { canUseTeam } from "@/lib/eliminator/access";
import { FAMILY_CODES } from "@/lib/eliminator/types";
import { saveTeam } from "@/lib/eliminator/gym-state";
import type { FamilyCode } from "@/lib/eliminator/types";
import { useGym } from "@/components/eliminator/shell";
import { controlClass, LockedNote, Page, PrimaryButton, SecondaryButton } from "@/components/eliminator/ui";

export default function TeamPage() {
  const gym = useGym();
  const [name, setName] = useState("Floor team");
  const [joinCode, setJoinCode] = useState("");
  const [message, setMessage] = useState("");
  if (!gym.ready) return <Page title="Team"><p>Loading…</p></Page>;
  if (!canUseTeam(gym.state.profile?.plan ?? "free")) {
    return <LockedNote title="Team" body="Team is $15 to $20 per seat, with a roster of up to 10, a leaderboard, playlists, and company objections. Billing is not connected in this preview." />;
  }
  const team = gym.state.team;
  const roster = [
    { id: "you", name: gym.state.profile?.displayName || "You", xp: gym.state.profile?.xp ?? 0, sample: false },
    ...(team?.members ?? []),
  ].sort((a, b) => b.xp - a.xp || a.name.localeCompare(b.name));
  const leader = roster[0];

  return (
    <Page title="Team" lede="Up to 10 people. The roster on this device is the preview. A signed-in team can sync when Supabase is connected.">
      {!team ? (
        <form
          className="flex flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            const code = `${name.replace(/[^a-z0-9]/gi, "").slice(0, 4).toUpperCase()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
            gym.update((state) => saveTeam(state, { name: name.trim() || "Floor team", inviteCode: code, playlist: [], members: [] }));
            gym.update((state) => (state.profile ? { ...state, profile: { ...state.profile, role: "leader" } } : state));
          }}
        >
          <label className="flex flex-col gap-2">Team name
            <input value={name} onChange={(event) => setName(event.target.value)} className={controlClass} />
          </label>
          <PrimaryButton type="submit">Create the roster</PrimaryButton>
        </form>
      ) : (
        <>
          <p className="text-lg">{team.name}</p>
          <p>Invite code: <strong>{team.inviteCode}</strong></p>
          <form
            className="flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              setMessage(joinCode.trim().toUpperCase() === team.inviteCode
                ? "That code matches this roster. On one device, you're already on it."
                : "That code doesn't match the team on this device.");
            }}
          >
            <label className="flex flex-col gap-2">Join with a code
              <input value={joinCode} onChange={(event) => setJoinCode(event.target.value)} className={controlClass} />
            </label>
            <SecondaryButton type="submit">Check code</SecondaryButton>
          </form>
          {message ? <p>{message}</p> : null}
          <h2 className="font-heading text-2xl">Leaderboard</h2>
          <ol className="flex flex-col gap-2">
            {roster.map((member, index) => (
              <li key={member.id} className="flex items-center justify-between rounded-2xl border border-border px-3 py-3">
                <span>{index + 1}. {member.name}{member.sample ? " (sample)" : ""}{leader?.id === member.id && leader.xp > 0 ? " · Week victor" : ""}</span>
                <span>{member.xp} XP</span>
              </li>
            ))}
          </ol>
          {team.members.length < 9 ? (
            <SecondaryButton
              onClick={() => {
                const next = team.members.length + 1;
                gym.update((state) => saveTeam(state, {
                  ...team,
                  members: [...team.members, { id: `sample-${next}`, name: `Sample rep ${next}`, xp: next * 40, sample: true }],
                }));
              }}
            >
              Add a sample rep
            </SecondaryButton>
          ) : null}
          <h2 className="font-heading text-2xl">Playlist</h2>
          <ul className="grid grid-cols-2 gap-2">
            {FAMILY_CODES.map((code) => {
              const on = team.playlist.includes(code);
              const label = gym.families.find((family) => family.code === code)?.name ?? code;
              return (
                <li key={code}>
                  <button
                    type="button"
                    aria-pressed={on}
                    className={`min-h-12 w-full rounded-2xl border px-2 text-left text-sm ${on ? "border-primary" : "border-border"}`}
                    onClick={() => {
                      const playlist = on ? team.playlist.filter((item) => item !== code) : [...team.playlist, code as FamilyCode];
                      gym.update((state) => saveTeam(state, { ...team, playlist }));
                    }}
                  >
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="text-sm text-muted-foreground">Assigned families lead the daily drill for Team.</p>
        </>
      )}
    </Page>
  );
}
