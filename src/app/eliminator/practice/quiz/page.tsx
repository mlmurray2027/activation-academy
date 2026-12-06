"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Quiz } from "@/components/eliminator/quiz";
import { Page } from "@/components/eliminator/ui";

function QuizRoute() {
  const params = useSearchParams();
  const ids = (params.get("ids") ?? "").split(",").filter(Boolean).slice(0, 12);
  const speakIds = (params.get("speak") ?? "").split(",").filter(Boolean);
  const kindParam = params.get("kind");
  const kind = kindParam === "drill" || kindParam === "baseline" ? kindParam : "practice";
  if (!ids.length) {
    return <Page title="Practice"><p>Pick a round from Today or Practice.</p></Page>;
  }
  return <Quiz ids={ids} speakIds={speakIds} kind={kind} />;
}

export default function QuizPage() {
  return (
    <Suspense fallback={<Page title="Practice"><p>Loading the round…</p></Page>}>
      <QuizRoute />
    </Suspense>
  );
}
