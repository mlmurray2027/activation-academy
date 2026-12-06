import { z } from "zod";
import { denyPreview } from "@/lib/eliminator/guard";
import { scoreSchema, scoreSpoken } from "@/lib/eliminator/score";

const bodySchema = z.object({
  transcript: z.string().trim().min(1).max(4000),
  modelAnswer: z.string().trim().min(1).max(8000),
  objection: z.string().max(1000).optional(),
});

const promptFor = (input: z.infer<typeof bodySchema>) => `You score a relationship seller rehearsing an objection.
Method E.L.I.M.:
- Empathize: acknowledge without arguing or caving.
- Locate: ask what is really behind it.
- Illuminate: reframe tied to the buyer's goal.
- Move forward: one clear low-pressure next step. No is acceptable.
No false urgency. No income claims.
Score each of empathize, locate, illuminate, move_forward, and clarity as an integer 0, 1, or 2.
Clarity is 2 when the answer is under about 60 seconds and has few filler words.
Deduct for pressure, false urgency, or overpromising.
total must equal the sum of the five scores.
Return JSON only, no markdown, with keys empathize, locate, illuminate, move_forward, clarity, total, strengths (1-3 short strings), improve (1-3 short strings), better_version (one short paragraph).

Objection: ${input.objection ?? ""}
Model answer: ${input.modelAnswer}
Transcript: ${input.transcript}`;

async function callClaude(input: z.infer<typeof bodySchema>) {
  const model = process.env.ANTHROPIC_MODEL;
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key || !model) throw new Error("Claude is not configured");
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 800,
      temperature: 0,
      messages: [{ role: "user", content: promptFor(input) }],
    }),
  });
  if (!response.ok) throw new Error(`Claude responded ${response.status}`);
  const payload = (await response.json()) as { content?: { text?: string }[] };
  const text = (payload.content ?? []).map((block) => block.text ?? "").join("\n");
  const jsonText = text.match(/\{[\s\S]*\}/)?.[0] ?? text;
  return scoreSchema.parse(JSON.parse(jsonText));
}

export async function POST(request: Request) {
  const denied = await denyPreview();
  if (denied) return denied;
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "Add an answer before scoring." }, { status: 400 });
  }
  const headers = { "X-Robots-Tag": "noindex, nofollow" };
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ ...scoreSpoken(parsed.data.transcript, parsed.data.modelAnswer), source: "mock" }, { headers });
  }
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const card = await callClaude(parsed.data);
      return Response.json({ ...card, source: "claude" }, { headers });
    } catch (error) {
      lastError = error;
    }
  }
  const message = lastError instanceof Error ? lastError.message : "Scoring failed";
  return Response.json({ error: `Scoring didn't finish (${message}).` }, { status: 502, headers });
}
