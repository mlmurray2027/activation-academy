import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tools",
  description: "Independent instruments for Activating Your Next. The Academy is one of them, not the container for the rest.",
};

const tools = [
  {
    href: "https://notimetowastepodcast.com",
    title: "No Time to Waste Podcast",
    role: "Inspiration",
    copy: "Why a person stops waiting. The show lives on its own site.",
    external: true,
  },
  {
    href: "https://mlmurray2027.github.io/activateyournext/",
    title: "Activating Your Next",
    role: "Discovery",
    copy: "A private inquiry into what the next chapter might be. You leave with a report made of your own words.",
    external: true,
  },
  {
    href: "https://mlmurray2027.github.io/capacity-for-change/",
    title: "Capacity for Change",
    role: "Readiness",
    copy: "A reading of whether you are equipped to make a transition, with a report you can keep.",
    external: true,
  },
  {
    href: "/growth",
    title: "Organizational Growth Simulator",
    role: "Strategy",
    copy: "The mathematics of building 100, 1,000, or 10,000 people. Addition beside multiplication, then a blueprint.",
    external: false,
  },
  {
    href: "/mastery",
    title: "Entrepreneurial Mastery Center",
    role: "Mastery map",
    copy: "Four levels and twenty pillars, from mastering yourself to mastering scale. One hundred lessons, each with a measurable action.",
    external: false,
  },
  {
    href: "/",
    title: "Activation Academy",
    role: "Mastery",
    copy: "The boardroom. Two screens above the table. One hundred ways to recognize your next, one recorded action at a time.",
    external: false,
  },
];

export default function ToolsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">Activating Your Next</p>
      <h1 className="mt-2 font-heading text-4xl sm:text-5xl">Six instruments. None of them is a hallway.</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Inspiration, discovery, readiness, strategy, and mastery. The Academy is the gathering room. The simulator and the assessments open on their own.
      </p>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2">
        {tools.map((tool, index) => {
          const body = (
            <>
              <p className="text-xs tracking-[0.18em] text-primary uppercase">
                0{index + 1} · {tool.role}
              </p>
              <h2 className="mt-2 font-heading text-2xl">{tool.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tool.copy}</p>
            </>
          );
          const className = "block rounded-xl border border-border bg-card p-5 hover:border-primary/50";
          return (
            <li key={tool.title}>
              {tool.external ? (
                <a className={className} href={tool.href} target="_blank" rel="noreferrer">
                  {body}
                </a>
              ) : (
                <Link className={className} href={tool.href}>
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </main>
  );
}
