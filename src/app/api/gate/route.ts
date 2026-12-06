import { NextResponse } from "next/server";
import { previewToken } from "@/lib/eliminator/preview";

export async function POST(request: Request) {
  const expected = process.env.OE_PREVIEW_CODE;
  if (!expected) return NextResponse.json({ ok: true, open: true });
  const body = (await request.json().catch(() => null)) as { code?: unknown } | null;
  const code = typeof body?.code === "string" ? body.code.trim() : "";
  if (code !== expected) {
    return NextResponse.json({ error: "That code doesn't match." }, { status: 401 });
  }
  const token = await previewToken(expected);
  const response = NextResponse.json({ ok: true });
  response.cookies.set("oe_gate", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
