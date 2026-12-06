"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { EXPERIENCE_LABEL, INDUSTRY_LABEL } from "@/lib/eliminator/copy";
import { freshProfile, setProfile } from "@/lib/eliminator/gym-state";
import type { Experience, Industry } from "@/lib/eliminator/types";
import { useGym } from "@/components/eliminator/shell";
import { controlClass, Field, Page, PrimaryButton } from "@/components/eliminator/ui";

export default function StartPage() {
  const gym = useGym();
  const router = useRouter();
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState<Industry>("travel");
  const [experience, setExperience] = useState<Experience>("new");
  const [error, setError] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      setError("Add the name you want on the gym floor.");
      return;
    }
    gym.update((state) => setProfile(state, freshProfile({ displayName: name, industry, experience })));
    router.push("/eliminator/baseline");
  }

  return (
    <Page title="Before the first rep" lede="A name, an industry, and how long you've been selling. Then ten questions set your first three families.">
      <form onSubmit={submit} className="flex max-w-lg flex-col gap-4">
        <Field label="Your name">
          <input value={name} onChange={(event) => setName(event.target.value)} className={controlClass} autoComplete="name" />
        </Field>
        <Field label="Industry">
          <select value={industry} onChange={(event) => setIndustry(event.target.value as Industry)} className={controlClass}>
            {Object.entries(INDUSTRY_LABEL).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </Field>
        <fieldset className="flex flex-col gap-2">
          <legend className="font-medium">Experience</legend>
          {(Object.entries(EXPERIENCE_LABEL) as [Experience, string][]).map(([value, label]) => (
            <label key={value} className="flex min-h-12 items-center gap-3 rounded-2xl border border-border px-3">
              <input type="radio" name="experience" checked={experience === value} onChange={() => setExperience(value)} />
              {label}
            </label>
          ))}
        </fieldset>
        {error ? <p>{error}</p> : null}
        <PrimaryButton type="submit">Start the baseline</PrimaryButton>
      </form>
    </Page>
  );
}
