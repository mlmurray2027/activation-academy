import type { Metadata } from "next";
import { Shell, type FamilyView } from "@/components/eliminator/shell";
import { POSITIONING } from "@/lib/eliminator/copy";
import { getCatalog } from "@/lib/eliminator/catalog";
import { openFamilies } from "@/lib/eliminator/guard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Objection Eliminator" },
  description: POSITIONING,
  robots: { index: false, follow: false },
  manifest: "/eliminator/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Objection Eliminator", statusBarStyle: "default" },
};

export default async function EliminatorLayout({ children }: { children: React.ReactNode }) {
  const catalog = getCatalog();
  const open = await openFamilies();
  const families: FamilyView[] = catalog.families.map((family) => {
    const locked = !!open && !open.includes(family.code);
    return {
      code: family.code,
      name: family.name,
      rootCause: locked ? "" : family.rootCause,
      whatTheBuyerNeeds: locked ? "" : family.whatTheBuyerNeeds,
      elim: locked
        ? { empathize: "", locate: "", illuminate: "", moveForward: "" }
        : family.elim,
      coachTip: locked ? "" : family.coachTip,
      avoid: locked ? [] : family.avoid,
      objectionIds: family.objections.map((item) => item.id),
      locked,
    };
  });
  const summaries = catalog.summaries.map((item) =>
    open && !open.includes(item.family) ? { ...item, objection: "" } : item,
  );
  const openKey = open ? open.join(",") : "all";
  return (
    <Shell summaries={summaries} families={families} openKey={openKey}>
      {children}
    </Shell>
  );
}
