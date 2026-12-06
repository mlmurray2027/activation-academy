import { getCatalog } from "@/lib/eliminator/catalog";
import { denyPreview } from "@/lib/eliminator/guard";

export async function GET(request: Request) {
  const denied = await denyPreview();
  if (denied) return denied;
  const ids = new URL(request.url).searchParams.get("ids")?.split(",").filter(Boolean).slice(0, 12) ?? [];
  const catalog = getCatalog();
  const items = ids.map((id) => catalog.byId[id]).filter(Boolean);
  return Response.json(
    { items },
    { headers: { "X-Robots-Tag": "noindex, nofollow", "cache-control": "private, no-store" } },
  );
}
