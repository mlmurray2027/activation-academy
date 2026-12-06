"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { OWNER, OWNER_PLACE } from "@/lib/eliminator/copy";
import { Page, PrimaryButton } from "@/components/eliminator/ui";

function UnlockForm() {
  const params = useSearchParams();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/gate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = (await response.json()) as { error?: string; open?: boolean };
      if (!response.ok) {
        setError(data.error || "That code doesn't match.");
        return;
      }
      const next = params.get("next") || "/eliminator";
      window.location.assign(next.startsWith("/eliminator") ? next : "/eliminator");
    } catch {
      setError("The gate didn't answer. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Page title="Private preview" lede="This rehearsal gym stays off the public web until release.">
      <form onSubmit={submit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-2">
          <span className="font-medium">Access code</span>
          <input
            value={code}
            onChange={(event) => setCode(event.target.value)}
            autoComplete="off"
            className="min-h-12 rounded-2xl border border-border bg-card px-3 text-base"
          />
        </label>
        <PrimaryButton type="submit" disabled={busy}>{busy ? "Checking…" : "Enter"}</PrimaryButton>
        {error ? <p className="text-base">{error}</p> : null}
      </form>
      <p className="text-sm text-muted-foreground">{OWNER} · {OWNER_PLACE}</p>
    </Page>
  );
}

export default function UnlockPage() {
  return (
    <Suspense fallback={<Page title="Private preview"><p>Loading…</p></Page>}>
      <UnlockForm />
    </Suspense>
  );
}
