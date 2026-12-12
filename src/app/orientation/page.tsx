import type { Metadata } from "next";
import Link from "next/link";
import { lessons, modules } from "@/lib/curriculum";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Welcome",
};

const steps = [
  {
    title: "Select a development module",
    copy: `${modules.length} modules. All are open, so start anywhere. The suggested path runs from noticing it is time to change through to a practice you can keep.`,
  },
  {
    title: "Watch the story",
    copy: "Every lesson plays. The story runs between thirty seconds and six minutes. At the landing point the player leaves the screen and the frame goes black.",
  },
  {
    title: "Read the Activation takeaway",
    copy: "Under the screen: the point of the story, the pillar it trains, and one best practice. The video itself does not carry that text.",
  },
  {
    title: "Activate your next",
    copy: `Write the action in your own words. Recording it counts the lesson toward your ${lessons.length} on this device.`,
  },
];

export default function OrientationPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">Welcome and orientation</p>
      <h1 className="mt-2 font-heading text-4xl">You did not come this far to only come this far.</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        Activation Academy is a working room for the second half of a life, built beside the No Time to Waste podcast. The point is not to collect speeches. The point is to recognize a next chapter and leave with something you will do.
      </p>
      <ol className="mt-8 space-y-5">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs tracking-[0.18em] text-primary uppercase">0{index + 1}</p>
            <h2 className="mt-1 font-heading text-2xl">{step.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.copy}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
        Three stories are already cut for the room: Steve Jobs on starting over, Les Brown on a label that outlived the person who gave it, and Tony Robbins on giving that other people can join. The other lessons carry the commentary and the action now. Their stories are still in the editing room, and the screen says so.
      </p>
      <Link href="/modules" className={cn(buttonVariants({ size: "lg" }), "mt-6 h-11 px-6")}>
        Select a development module
      </Link>
    </main>
  );
}
