import { notFound } from "next/navigation";
import { SpeakSession } from "@/components/eliminator/speak-session";
import { LockedNote } from "@/components/eliminator/ui";
import { getCatalog } from "@/lib/eliminator/catalog";
import { openFamilies, planFromCookie } from "@/lib/eliminator/guard";

export default async function SpeakPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const plan = await planFromCookie();
  if (plan === "free") {
    return (
      <LockedNote
        title="Say it out loud"
        body="Speaking is scored on Pro. Free practice stays with learn cards and multiple choice."
      />
    );
  }
  const item = getCatalog().byId[id];
  if (!item) notFound();
  const open = await openFamilies();
  if (open && !open.includes(item.family)) {
    return <LockedNote title="This family is on Pro" body="This objection opens with the rest of its family on Pro." />;
  }
  return <SpeakSession item={item} />;
}
