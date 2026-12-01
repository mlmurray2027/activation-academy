import type { Metadata } from "next";
import { GrowthSimulator } from "@/components/growth-simulator";

export const metadata: Metadata = {
  title: "Organizational Growth Simulator",
  description:
    "An independent calculator for the difference between personal production and organizational multiplication.",
};

export default function GrowthPage() {
  return (
    <main>
      <GrowthSimulator />
    </main>
  );
}
