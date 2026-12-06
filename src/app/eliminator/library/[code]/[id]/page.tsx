import { notFound } from "next/navigation";
import { Studio } from "@/components/eliminator/studio";
import { LockedNote } from "@/components/eliminator/ui";
import { getCatalog } from "@/lib/eliminator/catalog";
import { openFamilies } from "@/lib/eliminator/guard";

export default async function ObjectionPage({ params }: { params: Promise<{ code: string; id: string }> }) {
  const { code, id } = await params;
  const item = getCatalog().byId[id];
  if (!item || item.family !== code) notFound();
  const open = await openFamilies();
  if (open && !open.includes(item.family)) {
    return (
      <LockedNote
        title="This family is on Pro"
        body="Free practice includes three families, with learn cards and multiple choice. This objection opens on Pro."
      />
    );
  }
  return <Studio item={item} />;
}
