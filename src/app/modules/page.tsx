import type { Metadata } from "next";
import { ModuleMap } from "@/components/module-map";

export const metadata: Metadata = { title: "Modules" };

export default function ModulesPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">Curriculum</p>
      <h1 className="mt-2 font-heading text-4xl">Ten ways the next chapter gets recognized</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        The first fifty lessons are the foundation. The path runs from awareness to a thirty-day activation. Work them in order.
      </p>
      <div className="mt-8">
        <ModuleMap />
      </div>
    </main>
  );
}
