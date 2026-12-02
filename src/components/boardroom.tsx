"use client";

import Image from "next/image";
import { useSyncExternalStore, type ReactNode } from "react";
import type { ScreenLayout } from "@/components/story-screen";

const ALT =
  "The Activation Academy boardroom. An hourglass of glowing gold sand stands at the center of the table, under the lesson screens.";

const wide = "(min-width: 640px)";

function useWideScreen() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(wide);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(wide).matches,
    () => true,
  );
}

export function Boardroom({
  children,
  screen,
  caption,
  mode = "classroom",
}: {
  children?: ReactNode;
  screen?: (layout: ScreenLayout) => ReactNode;
  caption?: string;
  mode?: "entrance" | "classroom";
}) {
  const isWide = useWideScreen();

  const titleCard = (
    <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end bg-gradient-to-t from-black via-black/80 to-transparent px-4 pt-28 pb-6 text-center sm:px-10 sm:pt-36 sm:pb-10">
      {children}
    </div>
  );

  return (
    <section>
      {isWide ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-black sm:rounded-xl">
          <Image src="/boardroom.jpg" alt={ALT} fill priority={mode === "entrance"} sizes="100vw" className="object-cover" />
          <div
            className="hourglass-glow pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ left: "50.8%", top: "55.5%", width: "13%", aspectRatio: "1" }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 flex justify-between px-4 pt-3 font-mono text-[10px] tracking-[0.3em] text-primary/80 uppercase"
            aria-hidden
          >
            <span>Quantum room · live</span>
            <span>Time in motion</span>
          </div>
          {mode === "entrance" ? titleCard : screen?.("dual")}
        </div>
      ) : mode === "entrance" ? (
        <div className="relative h-[78vh] overflow-hidden bg-black">
          <Image src="/boardroom.jpg" alt={ALT} fill priority sizes="100vw" className="object-cover object-[center_42%]" />
          {titleCard}
        </div>
      ) : (
        <div>
          <div className="relative h-40 w-full">
            <Image src="/boardroom.jpg" alt="" fill sizes="100vw" className="object-cover object-[center_20%]" />
          </div>
          <div className="aspect-video w-full overflow-hidden bg-black">{screen?.("single")}</div>
        </div>
      )}

      {caption ? <p className="mt-3 text-center text-sm text-muted-foreground">{caption}</p> : null}
    </section>
  );
}
