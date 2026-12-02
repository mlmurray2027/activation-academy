import Image from "next/image";
import type { ReactNode } from "react";

/** Both overhead displays in public/boardroom.jpg, outer bezel to outer bezel. */
const overheadScreens = {
  left: "29%",
  top: "6.2%",
  width: "50.2%",
  height: "31.6%",
};

export function Boardroom({
  children,
  caption,
  mode = "classroom",
}: {
  children: ReactNode;
  caption?: string;
  mode?: "entrance" | "classroom";
}) {
  const titleCard = (
    <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end bg-gradient-to-t from-black via-black/80 to-transparent px-4 pt-28 pb-6 text-center sm:px-10 sm:pt-36 sm:pb-10">
      {children}
    </div>
  );

  return (
    <section>
      <div className="relative hidden aspect-[16/9] w-full overflow-hidden bg-black sm:block sm:rounded-xl">
        <Image
          src="/boardroom.jpg"
          alt="The Activation Academy boardroom. An hourglass of glowing gold sand stands at the center of the table, under the lesson screens."
          fill
          priority={mode === "entrance"}
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="hourglass-glow pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ left: "50.8%", top: "55.5%", width: "13%", aspectRatio: "1" }}
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between px-4 pt-3 font-mono text-[10px] tracking-[0.3em] text-primary/80 uppercase" aria-hidden>
          <span>Quantum room · live</span>
          <span>Time in motion</span>
        </div>
        {mode === "entrance" ? (
          titleCard
        ) : (
          <div className="absolute overflow-hidden bg-black" style={overheadScreens}>
            {children}
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              <span className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-black" style={{ left: "47%" }} />
              <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-primary/80" />
              <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-primary/80" />
              <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-primary/80" />
              <span className="absolute right-0 bottom-0 h-4 w-4 border-r border-b border-primary/80" />
            </div>
          </div>
        )}
      </div>

      <div className="sm:hidden">
        {mode === "entrance" ? (
          <div className="relative h-[78vh] overflow-hidden bg-black">
            <Image
              src="/boardroom.jpg"
              alt="The Activation Academy boardroom. An hourglass of glowing gold sand stands at the center of the table, under the lesson screens."
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_42%]"
            />
            {titleCard}
          </div>
        ) : (
          <div>
            <div className="relative h-40 w-full">
              <Image
                src="/boardroom.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-[center_20%]"
              />
            </div>
            <div className="aspect-video w-full overflow-hidden bg-black">{children}</div>
          </div>
        )}
      </div>

      {caption ? <p className="mt-3 text-center text-sm text-muted-foreground">{caption}</p> : null}
    </section>
  );
}
