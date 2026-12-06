import { cookies } from "next/headers";
import { familiesFromCookie } from "./access.ts";
import { previewToken } from "./preview.ts";
import type { FamilyCode, PlanId } from "./types.ts";

export async function denyPreview(): Promise<Response | null> {
  const code = process.env.OE_PREVIEW_CODE;
  if (!code) return null;
  const jar = await cookies();
  const token = await previewToken(code);
  if (jar.get("oe_gate")?.value === token) return null;
  return Response.json({ error: "This preview is locked." }, { status: 401 });
}

export async function openFamilies(): Promise<FamilyCode[] | null> {
  const jar = await cookies();
  return familiesFromCookie(jar.get("oe_open")?.value);
}

export async function planFromCookie(): Promise<PlanId> {
  const jar = await cookies();
  const plan = jar.get("oe_plan")?.value;
  if (plan === "pro" || plan === "team") return plan;
  return "free";
}
