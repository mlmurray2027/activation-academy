import { lessons } from "../src/lib/curriculum.ts";

const rows = lessons.filter((lesson) => lesson.featured);
const lines = [
  "# Cut sheet for lessons 51 to 100",
  "",
  "Each lesson is anchored to a featured voice and a public talk. A lesson plays its excerpt once its start and stop seconds are added to `src/lib/cuts.ts`. Confirm the first and last sentence by watching before you add a time. The Academy doubles nothing here: the times you enter are the times that play.",
  "",
  "| # | Lesson | Voice | Source talk | Start | Stop |",
  "|---|--------|-------|-------------|-------|------|",
  ...rows.map(
    (lesson) =>
      `| ${lesson.number} | \`${lesson.slug}\` | ${lesson.featured!.name} | [${lesson.featured!.source.replace(/\|/g, "-")}](${lesson.featured!.sourceUrl}) | | |`,
  ),
  "",
];
console.log(lines.join("\n"));
