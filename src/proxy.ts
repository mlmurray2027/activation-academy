import { NextResponse, type NextRequest } from "next/server";
import { previewToken } from "@/lib/eliminator/preview";

function locked(response: NextResponse) {
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const inGym = pathname === "/eliminator" || pathname.startsWith("/eliminator/");
  if (!inGym) return NextResponse.next();
  const code = process.env.OE_PREVIEW_CODE;
  if (!code || pathname.startsWith("/eliminator/unlock")) return locked(NextResponse.next());
  const token = await previewToken(code);
  if (request.cookies.get("oe_gate")?.value === token) return locked(NextResponse.next());
  const url = request.nextUrl.clone();
  url.pathname = "/eliminator/unlock";
  url.searchParams.set("next", pathname);
  return locked(NextResponse.redirect(url));
}

export const config = {
  matcher: ["/eliminator", "/eliminator/:path*"],
};
