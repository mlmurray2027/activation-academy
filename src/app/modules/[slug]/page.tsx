import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ModuleLessons } from "@/components/module-lessons";
import { getModule, modules } from "@/lib/curriculum";

export function generateStaticParams() {
  return modules.map((module) => ({ slug: module.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const track = getModule(slug);
  return { title: track?.title ?? "Module" };
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const track = getModule(slug);
  if (!track) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/modules" className="text-sm text-primary hover:underline">
        All modules
      </Link>
      <p className="mt-4 text-xs tracking-[0.22em] text-primary uppercase">
        Module {String(track.number).padStart(2, "0")}
      </p>
      <h1 className="mt-2 font-heading text-4xl">{track.title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{track.promise}</p>
      <ModuleLessons module={track} />
    </main>
  );
}
