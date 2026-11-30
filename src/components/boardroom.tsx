import type { ReactNode } from "react";

function Hourglass() {
  return (
    <div className="mx-auto hidden w-14 shrink-0 sm:block" aria-hidden>
      <svg viewBox="0 0 64 120" className="h-28 w-14 text-primary">
        <rect x="6" y="4" width="52" height="6" rx="1" fill="currentColor" />
        <rect x="6" y="110" width="52" height="6" rx="1" fill="currentColor" />
        <path
          d="M14 12 H50 L36 58 L50 108 H14 L28 58 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M20 22 H44 L36 46 Z" fill="currentColor" opacity="0.85">
          <animate
            attributeName="d"
            dur="6s"
            repeatCount="indefinite"
            values="M20 22 H44 L36 46 Z;M26 28 H38 L36 40 Z;M20 22 H44 L36 46 Z"
          />
        </path>
        <path d="M22 100 H42 L32 78 Z" fill="currentColor" opacity="0.55">
          <animate
            attributeName="opacity"
            dur="6s"
            repeatCount="indefinite"
            values="0.25;0.8;0.25"
          />
        </path>
      </svg>
      <p className="mt-1 text-center text-[10px] tracking-[0.22em] text-primary/80 uppercase">
        Time
      </p>
    </div>
  );
}

function Seats({ rows = 3 }: { rows?: number }) {
  return (
    <div className="pointer-events-none mt-6 space-y-2 px-2 sm:px-8" aria-hidden>
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="flex justify-center gap-2 sm:gap-3" style={{ opacity: 1 - row * 0.18 }}>
          {Array.from({ length: 9 - row }, (_, seat) => (
            <span
              key={seat}
              className="block h-5 w-7 rounded-t-md border border-primary/30 bg-gradient-to-b from-[#3a2c1c] to-[#120e0a] sm:h-7 sm:w-10"
              style={{ transform: `translateY(${row * 2}px)` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export function Boardroom({
  children,
  caption,
}: {
  children: ReactNode;
  caption?: string;
}) {
  return (
    <section className="room rounded-none sm:rounded-xl">
      <div className="relative z-10 px-3 pt-6 pb-2 sm:px-8 sm:pt-10">
        <div className="mb-4 flex items-end justify-between gap-3 text-[10px] tracking-[0.28em] text-primary/80 uppercase">
          <span>Activation Academy</span>
          <span className="hidden sm:inline">Boardroom</span>
        </div>
        <div className="grid items-end gap-4 sm:grid-cols-[4.5rem_minmax(0,1fr)_4.5rem]">
          <Hourglass />
          <div>
            <div className="screen-bezel rounded-md p-2 sm:p-3">
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                {children}
              </div>
            </div>
            {caption ? (
              <p className="mt-3 text-center text-sm text-muted-foreground">{caption}</p>
            ) : null}
          </div>
          <div className="hidden sm:block" aria-hidden>
            <div className="mx-auto h-24 w-10 rounded-sm border border-primary/40 bg-gradient-to-b from-[#4a3820] to-[#1a140e] shadow-lg" />
            <p className="mt-2 text-center text-[10px] tracking-[0.22em] text-primary/80 uppercase">
              Floor
            </p>
          </div>
        </div>
        <Seats />
      </div>
      <div className="room-floor" />
    </section>
  );
}
