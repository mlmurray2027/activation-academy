"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { lessons } from "@/lib/curriculum";
import { useProgress } from "@/lib/use-progress";

export function SiteHeader() {
  const { count, ready } = useProgress();
  const path = usePathname();
  if (path.startsWith("/eliminator")) return null;
  const inAcademy =
    path === "/" ||
    path.startsWith("/modules") ||
    path.startsWith("/lessons") ||
    path.startsWith("/orientation") ||
    path.startsWith("/mastery") ||
    path.startsWith("/voices") ||
    path.startsWith("/record");

  return (
    <header className="border-b border-border/80 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href={inAcademy ? "/" : "/tools"} className="min-w-0">
          <span className="block font-heading text-lg leading-none text-primary">
            {inAcademy ? "Activation Academy" : "Activating Your Next"}
          </span>
          <span className="mt-1 hidden truncate text-xs tracking-wide text-muted-foreground sm:block">
            {inAcademy ? "100 Ways to Recognize Your Next" : "Tools that stand on their own"}
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          {inAcademy ? (
            <Link href="/modules" className="text-foreground/90 hover:text-primary">
              Modules
            </Link>
          ) : (
            <Link href="/" className="text-foreground/90 hover:text-primary">
              Academy
            </Link>
          )}
          <Link href="/tools" className="text-foreground/90 hover:text-primary">
            Tools
          </Link>
          <Link href="/growth" className="text-foreground/90 hover:text-primary">
            Simulator
          </Link>
          <Link href="/mastery" className="hidden text-foreground/90 hover:text-primary md:inline">
            Mastery
          </Link>
          <Link href="/voices" className="hidden text-foreground/90 hover:text-primary md:inline">
            Voices
          </Link>
          <Link href="/record" className="hidden text-foreground/90 hover:text-primary sm:inline">
            My record
            {ready ? (
              <span className="ml-1 text-primary">
                {count}/{lessons.length}
              </span>
            ) : null}
          </Link>
          <a
            href="https://notimetowastepodcast.com"
            className="hidden text-muted-foreground hover:text-primary sm:inline"
          >
            Podcast
          </a>
        </nav>
      </div>
    </header>
  );
}
