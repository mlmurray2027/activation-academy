import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 className="font-heading text-3xl">That room is not on the schedule.</h1>
      <p className="mt-3 text-muted-foreground">The Academy entrance is still open.</p>
      <Link href="/" className="mt-6 inline-block text-primary hover:underline">
        Return to 100 Ways to Recognize Your Next
      </Link>
    </main>
  );
}
