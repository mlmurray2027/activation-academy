import type { Metadata } from "next";
import { ModuleMap } from "@/components/module-map";
import { lessons, modules } from "@/lib/curriculum";

export const metadata: Metadata = { title: "Modules" };

export default function ModulesPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">Curriculum</p>
      <h1 className="mt-2 font-heading text-4xl">{modules.length} modules, {lessons.length} lessons</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Every lesson has a story on the screens. The path runs from noticing it is time to change, through Steve Harvey, Oprah Winfrey, and Jim Rohn, to a practice you can keep. Start anywhere. Each recorded action counts toward your {lessons.length}.
      </p>
      <div className="mt-8">
        <ModuleMap />
      </div>
    </main>
  );
}
