import { z } from "zod";
import { denyPreview } from "@/lib/eliminator/guard";
import { createSupabaseServer } from "@/lib/supabase/server";

const payload = z.object({
  profile: z.object({
    displayName: z.string(),
    industry: z.string(),
    experience: z.string(),
    role: z.string(),
    plan: z.string(),
    weakest: z.array(z.string()),
    xp: z.number(),
    streak: z.number(),
  }).nullable(),
  attempt: z.object({
    objectionId: z.string(),
    mode: z.string(),
    correct: z.boolean().nullable(),
    confidence: z.string().nullable(),
    transcript: z.string().nullable(),
    total: z.number().nullable(),
  }).optional(),
  mastery: z.object({
    level: z.number().int().min(1).max(5),
    due: z.string(),
  }).optional(),
});

export async function POST(request: Request) {
  const denied = await denyPreview();
  if (denied) return denied;
  const headers = { "X-Robots-Tag": "noindex, nofollow" };
  const supabase = await createSupabaseServer();
  if (!supabase) return Response.json({ stored: "local" }, { headers });
  const { data } = await supabase.auth.getUser();
  if (!data.user) return Response.json({ stored: "local" }, { headers });
  const parsed = payload.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ stored: "local" }, { headers });
  const userId = data.user.id;
  if (parsed.data.profile) {
    await supabase.from("profiles").upsert({
      user_id: userId,
      display_name: parsed.data.profile.displayName,
      industry: parsed.data.profile.industry,
      experience: parsed.data.profile.experience,
      role: parsed.data.profile.role === "leader" ? "leader" : "rep",
      plan: parsed.data.profile.plan === "pro" || parsed.data.profile.plan === "team" ? parsed.data.profile.plan : "free",
      weakest: parsed.data.profile.weakest,
      xp: parsed.data.profile.xp,
      streak: parsed.data.profile.streak,
      updated_at: new Date().toISOString(),
    });
  }
  if (parsed.data.attempt) {
    await supabase.from("attempts").insert({
      user_id: userId,
      objection_id: parsed.data.attempt.objectionId,
      mode: parsed.data.attempt.mode,
      correct: parsed.data.attempt.correct,
      confidence: parsed.data.attempt.confidence,
      transcript: parsed.data.attempt.transcript,
      total: parsed.data.attempt.total,
    });
  }
  if (parsed.data.mastery && parsed.data.attempt) {
    await supabase.from("mastery").upsert({
      user_id: userId,
      objection_id: parsed.data.attempt.objectionId,
      level: parsed.data.mastery.level,
      due_at: parsed.data.mastery.due,
      last_result: parsed.data.attempt.correct ? "right" : "wrong",
      updated_at: new Date().toISOString(),
    });
  }
  return Response.json({ stored: "supabase" }, { headers });
}
