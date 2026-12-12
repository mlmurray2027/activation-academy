import Link from "next/link";
import { lessons } from "@/lib/curriculum";
import { Boardroom } from "@/components/boardroom";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function EntrancePage() {
  return (
    <main>
      <Boardroom mode="entrance">
        <div className="flex h-full flex-col items-center justify-center bg-black px-6 text-center">
          <p className="text-[11px] tracking-[0.32em] text-primary uppercase">No Time to Waste</p>
          <h1 className="mt-3 max-w-xl font-heading text-3xl text-primary sm:text-5xl">
            100 Ways to Recognize Your Next
          </h1>
          <p className="mt-4 max-w-md text-sm text-zinc-300 sm:text-base">
            {lessons.length} lessons are open. Every one plays a real story, then asks for a decision you can keep.
          </p>
          <Link href="/orientation" className={cn(buttonVariants({ size: "lg" }), "mt-6 h-11 px-6")}>
            Enter the Activation Academy
          </Link>
        </div>
      </Boardroom>
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-8 text-center">
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          This room is the Academy. The story plays on the two screens above the table. The hourglass at the center is the time already moving. The other instruments stand outside this room.
        </p>
        <Link href="/tools" className="mt-4 text-sm text-primary hover:underline">
          Open the independent tools
        </Link>
      </div>
    </main>
  );
}
