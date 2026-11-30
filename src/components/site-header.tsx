"use client";

import Link from "next/link";
import { useProgress } from "@/lib/use-progress";

export function SiteHeader() {
  const { count, ready } = useProgress();

  return (
    <header className="border-b border-border/80 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="min-w-0">
          <span className="block font-heading text-lg leading-none text-primary">Activation Academy</span>
          <span className="mt-1 hidden truncate text-xs tracking-wide text-muted-foreground sm:block">
            100 Ways to Recognize Your Next
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/modules" className="text-foreground/90 hover:text-primary">
            Modules
          </Link>
          <Link href="/record" className="text-foreground/90 hover:text-primary">
            My record
            {ready ? <span className="ml-1 text-primary">{count}/50</span> : null}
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
