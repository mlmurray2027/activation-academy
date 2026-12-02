import type { Metadata } from "next";
import { ModuleMap } from "@/components/module-map";

export const metadata: Metadata = { title: "Modules" };

export default function ModulesPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">Curriculum</p>
      <h1 className="mt-2 font-heading text-4xl">Twenty modules, one hundred lessons</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        The first fifty lessons are the foundation and run from awareness to a thirty-day activation. The next fifty put leading voices to work on opportunity, prospecting, persuasion, recruiting and leadership. Take them in the suggested order or choose your own. Every lesson counts toward your 100.
      </p>
      <div className="mt-8">
        <ModuleMap />
      </div>
    </main>
  );
}
