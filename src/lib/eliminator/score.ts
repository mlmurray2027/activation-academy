import { z } from "zod";

export const scoreSchema = z
  .object({
    empathize: z.number().int().min(0).max(2),
    locate: z.number().int().min(0).max(2),
    illuminate: z.number().int().min(0).max(2),
    move_forward: z.number().int().min(0).max(2),
    clarity: z.number().int().min(0).max(2),
    total: z.number().int().min(0).max(10),
    strengths: z.array(z.string().min(1)).min(1).max(4),
    improve: z.array(z.string().min(1)).min(1).max(4),
    better_version: z.string().min(1),
  })
  .refine(
    (s) =>
      s.total === s.empathize + s.locate + s.illuminate + s.move_forward + s.clarity,
    { message: "total must equal the five beats" },
  );

export type ScoreCard = z.infer<typeof scoreSchema>;

const EMPATHY =
  /\b(thank|thanks|appreciate|makes sense|that's fair|that is fair|fair enough|of course|totally|i understand|i hear|you're right|you are right|no problem|good question|smart|i get that|i'd feel|i would feel|respect)\b/i;
const PRESSURE =
  /\b(act now|miss out|last chance|limited time|only today|hurry|don't wait|do not wait|before it's gone|before it is gone|you'll regret|you will regret|spots? (are|is) filling|decide today|this week only|price goes up|won't last|will not last|going fast)\b/i;
const OVERPROMISE =
  /\b(i guarantee|i promise you|nothing will ever|you'll definitely|you will definitely|you will make|you'll make|six figures|everyone succeeds|no one fails|you can't lose|you cannot lose)\b/i;
const MOVE =
  /\b(want me to|would you like|sound (ok|okay|fair|good)|if you'd like|if you would like|no obligation|either way|no is|your call|up to you|shall i|could we|i can send|i'll check|i will check|happy to)\b/i;
const FILLER = /\b(um+|uh+|er+|like|you know|sort of|kind of)\b/gi;

function clampBeat(n: number): 0 | 1 | 2 {
  if (n <= 0) return 0;
  if (n >= 2) return 2;
  return 1;
}

/**
 * Deterministic stand-in for the Claude rubric.
 * Same transcript and model answer always produce the same card.
 * Clarity rewards a short answer (under ~160 words, a minute of speech) and few fillers.
 * Pressure, false urgency, and overpromising pull points off.
 */
export function scoreSpoken(transcript: string, modelAnswer: string): ScoreCard {
  const text = transcript.trim().slice(0, 4000);
  const words = text.length ? text.split(/\s+/).filter(Boolean) : [];
  const fillers = text.match(FILLER)?.length ?? 0;
  const hasQuestion = /\?/.test(text);
  const pressure = PRESSURE.test(text) || OVERPROMISE.test(text);

  let empathize = 0;
  if (EMPATHY.test(text)) empathize = 2;
  else if (words.length >= 12) empathize = 1;

  let locate = 0;
  if (hasQuestion) locate = 2;
  else if (/\b(what|which|how|who|when|why)\b/i.test(text)) locate = 1;

  let illuminate = 0;
  if (words.length >= 28 && !pressure) illuminate = 2;
  else if (words.length >= 14) illuminate = 1;

  let move = 0;
  if (MOVE.test(text) && !pressure) move = 2;
  else if (MOVE.test(text) || /\?/.test(text.split(".").slice(-1)[0] ?? "")) move = 1;

  let clarity: 0 | 1 | 2 = 2;
  if (words.length === 0) clarity = 0;
  else if (words.length < 8 || words.length > 220) clarity = 0;
  else if (words.length > 160) clarity = 1;
  if (fillers >= 4) clarity = 0;
  else if (fillers >= 2) clarity = clampBeat(clarity - 1);

  if (pressure) {
    illuminate = clampBeat(illuminate - 1);
    move = clampBeat(move - 1);
    clarity = clampBeat(clarity - 1);
  }

  const total = empathize + locate + illuminate + move + clarity;
  const strengths: string[] = [];
  const improve: string[] = [];
  if (empathize === 2) strengths.push("You acknowledged the concern before you answered it.");
  else improve.push("Start by acknowledging the concern, without arguing or giving in.");
  if (locate === 2) strengths.push("You asked a question that looks for the real concern.");
  else improve.push("Ask one question that finds what is actually in the way.");
  if (illuminate === 2) strengths.push("You offered a reframe tied to their goal, without a lecture.");
  else improve.push("Add one calm reframe tied to what they want, then stop talking.");
  if (move === 2) strengths.push("You offered one low-pressure next step.");
  else improve.push("End with one clear next step, and make no an acceptable answer.");
  if (clarity === 2) strengths.push("The length was easy to follow.");
  else if (words.length > 160) improve.push("Shorten it. Aim for under a minute, with few fillers.");
  else if (fillers >= 2) improve.push("Drop the fillers so the four beats stay easy to hear.");
  else if (words.length < 8) improve.push("Give the whole answer, not a fragment.");
  if (pressure) improve.push("Take out pressure, false urgency, and promises you cannot keep.");
  if (strengths.length === 0) strengths.push("You put an answer into words. That is the rep.");
  if (improve.length === 0) improve.push("Keep this shape. The four beats are already doing the work.");

  const card: ScoreCard = {
    empathize,
    locate,
    illuminate,
    move_forward: move,
    clarity,
    total,
    strengths: strengths.slice(0, 4),
    improve: improve.slice(0, 4),
    better_version: modelAnswer.trim() || "Use the four beats: acknowledge, ask, reframe, then one small next step.",
  };
  return scoreSchema.parse(card);
}
