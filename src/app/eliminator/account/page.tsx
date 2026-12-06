"use client";

import { useState } from "react";
import { PLAN_LABEL } from "@/lib/eliminator/copy";
import { setPlan, setRole } from "@/lib/eliminator/gym-state";
import type { PlanId } from "@/lib/eliminator/types";
import { useGym } from "@/components/eliminator/shell";
import { controlClass, Page, PrimaryButton, SecondaryButton } from "@/components/eliminator/ui";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export default function AccountPage() {
  const gym = useGym();
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const profile = gym.state.profile;

  async function sendLink(event: React.FormEvent) {
    event.preventDefault();
    if (!url || !anon) return;
    const { createBrowserClient } = await import("@supabase/ssr");
    const supabase = createBrowserClient(url, anon);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/eliminator/auth/callback` },
    });
    setNote(error ? "The sign-in email didn't send. Check the address and the Supabase settings." : "Check your email for the sign-in link.");
  }

  return (
    <Page title="Account" lede="Progress stays on this device until you sign in with Supabase.">
      {profile ? <p className="text-lg">{profile.displayName} · {PLAN_LABEL[profile.plan]} · {profile.role === "leader" ? "Leader" : "Rep"}</p> : <p>Set up from the start page to keep a name on the streak.</p>}
      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-2xl">Preview plan</h2>
        <p className="text-sm text-muted-foreground">This switch is only for the private proof. It does not bill anyone. Stripe Checkout is a seam on the pricing page.</p>
        <div className="flex flex-col gap-2">
          {(["free", "pro", "team"] as PlanId[]).map((plan) => (
            <SecondaryButton key={plan} pressed={profile?.plan === plan} onClick={() => gym.update((state) => setPlan(state, plan))}>
              {PLAN_LABEL[plan]}
            </SecondaryButton>
          ))}
        </div>
        {profile ? (
          <SecondaryButton onClick={() => gym.update((state) => setRole(state, profile.role === "leader" ? "rep" : "leader"))}>
            {profile.role === "leader" ? "Switch to rep" : "I'm a leader"}
          </SecondaryButton>
        ) : null}
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-2xl">Sign in</h2>
        {url && anon ? (
          <form onSubmit={sendLink} className="flex flex-col gap-3">
            <label className="flex flex-col gap-2">Email
              <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className={controlClass} />
            </label>
            <PrimaryButton type="submit">Email me a link</PrimaryButton>
          </form>
        ) : (
          <p>Demo mode. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to turn on magic-link sign-in. Until then, the gym runs fully on this device.</p>
        )}
        {note ? <p>{note}</p> : null}
      </section>
    </Page>
  );
}
