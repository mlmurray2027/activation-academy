import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LessonRoom } from "@/components/lesson-room";
import { getLesson, lessons } from "@/lib/curriculum";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  return { title: lesson ? `Lesson ${lesson.number}: ${lesson.title}` : "Lesson" };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) redirect("/");
  return (
    <main>
      <LessonRoom key={lesson.slug} lesson={lesson} />
    </main>
  );
}
