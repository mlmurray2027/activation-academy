import { STRIPE_TODO } from "@/lib/eliminator/billing";

export async function POST() {
  return Response.json({ todo: STRIPE_TODO }, { status: 501, headers: { "X-Robots-Tag": "noindex, nofollow" } });
}
