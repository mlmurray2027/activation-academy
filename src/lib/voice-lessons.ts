import { allPillars } from "./mastery.ts";
import { verifiedCuts } from "./cuts.ts";
import { slugify } from "./slug.ts";
import type { Lesson, Module } from "./types";
import { getVoice } from "./voices.ts";

type Entry = [voice: string, takeaway: string, practice: string, exercise: string];

/** One entry per lesson of pillars 6 through 15, in order. */
const entries: Entry[] = [
  // Pillar 6: Identifying Market Opportunities
  ["bismark", "Every complaint is a need that nobody has supplied yet. Before you invent an offer, collect the sentences people already say out loud when something does not work.", "Write complaints in the speaker's own words.", "For three days, record each complaint you hear about your field, who said it, and what it cost them."],
  ["gladwell", "A product for everyone usually fits no one. The opportunity tends to sit with a specific group whose version of the problem is sharper than the average.", "Describe one person, not a market.", "Name the group that would be most relieved by a solution. Write what a bad week looks like for them."],
  ["gates", "People are already solving this problem, badly or expensively. Knowing what they do today shows you what to beat and how large the gap is.", "Measure the current solution before you propose a new one.", "List the three things people use today instead of your offer. Write one number showing where each falls short."],
  ["rohn", "A good idea in the wrong season goes nowhere. Timing is not luck. It is paying attention to what has changed that makes this possible now.", "Name what changed.", "Write three things that are true today and were not true five years ago that make your offer more useful."],
  ["kobe", "Preparation beats confidence. Run a small version of the idea in front of real people before you spend a month building the large one.", "Rehearse in public, at low cost.", "Design a test you can run in seven days with five people. Write the result that would make you continue and the result that would make you stop."],

  // Pillar 7: Prospecting and Lead Generation
  ["carnegie", "People say yes to those they already trust. The most useful prospecting asset you own is a written list of people who know who you are.", "Write names before you write scripts.", "Write fifty names. Mark each as close, familiar, or distant, and circle the ten you would call first."],
  ["evans", "Relationships compound. A short, honest message to someone who already knows you will usually outperform a polished message to a stranger.", "Begin where trust already exists.", "Pick five people who know your work. Write each a two-sentence message that asks for their opinion, not their money."],
  ["maxwell", "Satisfied people want to help, but they cannot guess whom. Make it easy by asking for one introduction to a person of a specific kind.", "Be specific about who you are looking for.", "Write the sentence that describes your ideal introduction: who they are, what they struggle with, and why you can help."],
  ["tracy", "Activity you do not count tends to shrink. Choose one number for new conversations each week and report it to someone every Friday.", "Pick a number you can beat in a bad week.", "Set your weekly conversation number. Write who you will report it to and the day you will do it."],
  ["franklin", "Most results come after the first silence or the first no. Faithful follow-up is not pressure. It is proof that you meant what you said.", "Follow up once more than feels comfortable.", "List the conversations that went quiet. Write the one-sentence follow-up you will send to each."],

  // Pillar 8: Communication and Storytelling
  ["gates", "A message with five points delivers none. Choose the one idea you want remembered, put it first, and let the rest wait.", "Cut until one idea survives.", "Take a recent message you sent. Rewrite it so a reader could repeat its single point from memory."],
  ["oprah", "A true story carries more than a claim. When you tell what happened to a real person, listeners can see themselves in it.", "Tell what happened, not what you believe.", "Write a two-minute story: the situation, the turning point, and the result. Use a real person and leave out the adjectives."],
  ["osteen", "Simple language reaches more people and is easier to repeat. If a ten-year-old could not follow your sentence, it is still a draft.", "Choose the shorter word.", "Pick three phrases from your pitch that only insiders use. Replace each with words a neighbor would use."],
  ["carnegie", "People feel understood when they are asked about themselves and heard. A good question offers interest before you ask for attention.", "Ask before you tell.", "Write four questions about the other person's situation. Use them in your next conversation and note what you learned."],
  ["peale", "A brief note after a meeting tells someone they mattered. It also puts the next step in writing, where it cannot be misremembered.", "Write within a day.", "After your next conversation, send three sentences: what you heard, what you will do, and what you ask of them."],

  // Pillar 9: Presentation and Persuasion
  ["carnegie", "People listen to what concerns them. Begin with the problem as the other person describes it, and your offer arrives as an answer.", "Lead with their words.", "Write the first two sentences of your presentation using only the language your customer uses about their problem."],
  ["tracy", "Three points can be held. With more than that, the listener chooses one for you. Decide which three carry the decision.", "Cut to three.", "List everything you could say. Circle three points and write one sentence on why each matters to the listener."],
  ["peale", "Doubt is a request for reassurance, not an attack. Answer the honest objection plainly, and confidence follows from the facts, not from pressure.", "Welcome the objection.", "List the three doubts you hear most. Write a truthful two-sentence answer to each."],
  ["munroe", "A purpose without a next step is a wish. End every presentation with one clear action and a date.", "Name the step.", "Write the closing line of your presentation: one action, who does it, and by when."],
  ["kobe", "Excellence is rehearsed. Saying the words aloud shows you where you stumble and what to cut.", "Rehearse the awkward part twice.", "Record yourself giving your presentation. Mark every place you hesitate and rewrite that sentence."],

  // Pillar 10: Negotiation and Closing
  ["magic", "You can only negotiate well if you know what you will accept. Decide your lowest acceptable terms and what you will trade before you sit down.", "Settle your limits first.", "Write your lowest acceptable terms, two things you can give, and one thing you cannot."],
  ["tracy", "Many deals stall because no one asked for a decision. A clear request respects the other person's time.", "Say the ask in one sentence.", "Write the single sentence that asks for a decision. Use it with one person this week."],
  ["oprah", "After you ask, stop talking. Silence gives the other person room to think and to answer honestly.", "Count ten seconds.", "In your next conversation where you ask for something, wait ten full seconds. Write what they said first."],
  ["nightingale", "A no is information. Treated well, it shows what to change, and it keeps the door open for a later yes.", "Ask what would change the answer.", "Write three questions you can ask after a no that learn something and end warmly."],
  ["evans", "A deal can end while a relationship continues. How you treat someone who declines will be remembered longer than the terms.", "Part kindly.", "Write a short, no-pressure note to someone who said no recently. Send it."],

  // Pillar 11: Recruiting Talent
  ["maxwell", "You will recruit more of whoever you picture. Describe the person who succeeds in your organization before you meet candidates.", "Write the profile first.", "List five traits of the best person you have worked with. Write one interview question that would show each."],
  ["gladwell", "The right people gather somewhere already. Find the places, groups, and routines where they spend time instead of waiting for them to find you.", "Go to them.", "Name three places or groups where your ideal recruit already is. Plan one visit this month."],
  ["osteen", "An invitation works best when it is honest and specific. Say what you are building and whom you are asking, and let them choose.", "Invite plainly.", "Write a four-sentence invitation to one person: what, why them, what it asks, and how to say no."],
  ["bismark", "Good recruiting runs in both directions. You choose people, and they choose a system they can trust. The clearer your structure, the more clearly they can choose.", "Show your system.", "Write five questions you will ask a candidate and five they should ask you. Answer the second five honestly."],
  ["nightingale", "Recruiting is a flow, not an event. Keep a short list of people you are in conversation with so a gap never forces a poor choice.", "Always have five in conversation.", "Create a one-page list of five candidates, the last contact date, and the next step for each."],

  // Pillar 12: Effective Onboarding
  ["magic", "Early success builds belief. Give a new person one task they can finish in the first week and let them feel the first win.", "Make the first task finishable.", "Define one concrete task a new person can complete in five days. Write how they will know it is done."],
  ["gates", "People are overwhelmed by what they cannot see. A one-page plan with dates lets a new member measure their own progress.", "Put the plan on one page.", "Draft a one-page thirty-day plan for a new person: three goals, three dates, one contact."],
  ["maxwell", "People stay where they belong. Introduce a new person to two others on day one so they have someone to ask.", "Connect them early.", "List who a new person should meet in week one and why. Make the first two introductions."],
  ["franklin", "Faithfulness shows in attention. Short, scheduled check-ins tell a new person that someone is watching with care.", "Put the check-ins on the calendar.", "Schedule check-ins at day three, ten, and thirty. Write the two questions you will ask each time."],
  ["evans", "The newest person sees your system most honestly. Ask what was confusing and fix it before the next person arrives.", "Listen for the stumbles.", "Ask your newest team member what was unclear in their first week. Change one thing based on the answer."],

  // Pillar 13: Training and Duplication
  ["rohn", "What is not written down belongs to one person's memory. Writing the steps turns a personal skill into something a team can use.", "Write the steps in order.", "List the steps of your most important activity in plain order. Ask one person to follow them without help."],
  ["kobe", "Skill is learned by doing it with someone watching. Do the task once with them, then watch them do it once.", "Demonstrate, then observe.", "Teach one skill to a new person this way. Write what they did well and the one thing to adjust."],
  ["gladwell", "Systems that spread are the ones ordinary people can run. Cut any step that only exceptional people can do.", "Remove the step only you can do.", "Mark each step in your process that depends on your personal talent. Rewrite one so someone else could repeat it."],
  ["munroe", "Potential is released when people can pass on what they know. Ask a learner to explain the process to you, and you will see what was understood.", "Ask them to teach it back.", "After your next training, ask the learner to explain it in their own words. Note the gaps and fix the explanation."],
  ["nightingale", "Good examples save everyone time. Keep the best scripts, stories, and results in one place anyone on the team can open.", "Collect the examples that work.", "Gather five of your best examples into one shared folder. Write a one-line note on why each worked."],

  // Pillar 14: Delegation and Accountability
  ["tracy", "You cannot grow while you do everything. Write down your tasks and mark the few that truly need you.", "Separate what only you can do.", "List every task from one week. Mark each as yours or delegable, and circle the first one you will hand off."],
  ["maxwell", "Delegation fails when the result is unclear. Hand over the outcome, the deadline, and the standard, not just a task.", "Define the result.", "Write a delegation note for one task: the result you want, the date, and what good looks like."],
  ["magic", "Trust is built by checkpoints, not by watching. Agree when you will look at the work, then stay out of it until then.", "Set the checkpoint.", "For one delegated task, set one checkpoint date and write the question you will ask at that time."],
  ["evans", "Accountability is care with a standard attached. A direct, kind conversation about a missed commitment protects the relationship and the result.", "Say it kindly and directly.", "Write the three sentences you will use in a hard conversation: what you saw, what it affects, and what you ask."],
  ["oprah", "People repeat what is recognized. Naming someone's contribution in front of others tells them, and everyone else, what matters.", "Name the contribution.", "Write three specific sentences of credit for someone on your team. Say them where others can hear."],

  // Pillar 15: Developing Independent Leaders
  ["munroe", "Leaders show up before they are titled. Look for the people who act without being asked and notice what they are already carrying.", "Watch for initiative.", "Name two people who act before being asked. Write one example for each."],
  ["bismark", "A leader is grown by responsibility for results through others. Hand someone a small group and a clear outcome inside a system they understand.", "Give responsibility inside a structure.", "Choose one person to lead a small group. Write the outcome, their authority, and when you will review."],
  ["franklin", "Rescuing keeps people dependent. A question shows faith in their ability and builds a leader who can solve the next problem alone.", "Answer with a question.", "Write three questions you will ask the next time someone brings you a problem instead of giving the answer."],
  ["osteen", "People grow when someone expects more of them than they expect of themselves. Offer a task a little beyond what they have done.", "Offer a stretch.", "Choose one person and one assignment slightly beyond their experience. Write the support you will give."],
  ["peale", "Confidence is built by doing, not by hearing. Let a developing leader run the meeting while you sit and listen.", "Step back and listen.", "Ask a developing leader to run your next team meeting. Write three things you noticed and tell them one."],
];

const pillars = allPillars.slice(5, 15);


export const voiceModuleSlugs = [
  "opportunities",
  "prospecting",
  "storytelling",
  "persuasion",
  "closing",
  "recruiting",
  "onboarding",
  "duplication",
  "delegation",
  "leaders",
];

export const voiceModules: Module[] = pillars.map((pillar, index) => ({
  number: 11 + index,
  slug: voiceModuleSlugs[index],
  title: pillar.title,
  promise: pillar.promise,
}));

/** Builds lessons 51 through 100. Pass the count of lessons that come before them. */
export function buildVoiceLessons(startNumber: number): Lesson[] {
  const used: Record<string, number> = {};
  const lessons: Lesson[] = [];
  pillars.forEach((pillar, pillarIndex) => {
    pillar.lessons.forEach((item, lessonIndex) => {
      const entry = entries[pillarIndex * 5 + lessonIndex];
      const [voiceKey, takeaway, practice, exercise] = entry;
      const voice = getVoice(voiceKey);
      const turn = used[voiceKey] ?? 0;
      used[voiceKey] = turn + 1;
      const source = voice.videos[turn % voice.videos.length];
      const slug = slugify(item.title);
      const sourceUrl = `https://www.youtube.com/watch?v=${source.id}`;
      const cut = verifiedCuts[slug];
      lessons.push({
        slug,
        number: startNumber + lessons.length,
        moduleSlug: voiceModuleSlugs[pillarIndex],
        title: item.title,
        opening: `The voice for this lesson is ${voice.name}, ${voice.role}, known for teaching ${voice.theme}.`,
        pillar: pillar.title,
        featured: { name: voice.name, role: voice.role, youtubeId: source.id, source: `${source.title}, ${source.channel}`, sourceUrl },
        clip: cut
          ? {
              youtubeId: source.id,
              start: cut.start,
              end: cut.end,
              speaker: voice.name,
              source: `${source.title}, ${source.channel}`,
              sourceUrl: `${sourceUrl}&t=${cut.start}s`,
            }
          : undefined,
        takeaway,
        practice,
        exercise,
        action: item.action,
      });
    });
  });
  return lessons;
}
