import type { Lesson, Module } from "./types";
import { voices } from "./voices.ts";
import { buildVoiceLessons, voiceModules } from "./voice-lessons.ts";

const foundationModules: Module[] = [
  {
    number: 1,
    slug: "awareness",
    title: "Awareness and Self-Discovery",
    promise: "Recognize the signs that it is time for a change.",
  },
  {
    number: 2,
    slug: "reinvention",
    title: "Identity and Reinvention",
    promise: "Move past the person you have historically been.",
  },
  {
    number: 3,
    slug: "mindset",
    title: "Mindset and Belief Systems",
    promise: "Take back ground from a limiting belief.",
  },
  {
    number: 4,
    slug: "courage",
    title: "Courage and Decision-Making",
    promise: "Move from contemplation to a commitment.",
  },
  {
    number: 5,
    slug: "mastery",
    title: "Discipline and Personal Mastery",
    promise: "Build the habits that can carry a next chapter.",
  },
  {
    number: 6,
    slug: "time",
    title: "Time Stewardship",
    promise: "See what your time actually costs and what it can still fund.",
  },
  {
    number: 7,
    slug: "resilience",
    title: "Resilience and Adversity",
    promise: "Turn a setback into information you can use.",
  },
  {
    number: 8,
    slug: "vision",
    title: "Vision and Opportunity",
    promise: "Name a direction clearly enough to recognize it when it shows up.",
  },
  {
    number: 9,
    slug: "leadership",
    title: "Leadership and Influence",
    promise: "Put what you know to work for someone else.",
  },
  {
    number: 10,
    slug: "legacy",
    title: "Execution and Legacy",
    promise: "Activate the next chapter and leave something in motion.",
  },
];

export const modules: Module[] = [...foundationModules, ...voiceModules];

type Draft = {
  slug: string;
  moduleSlug: string;
  title: string;
  opening: string;
  pillar: string;
  youtubeId: string;
  start: number;
  end: number;
  speaker: string;
  source: string;
  takeaway: string;
  practice: string;
  exercise: string;
  action: string;
};

const drafts: Draft[] = [
  {
    slug: "fear-and-complacency",
    moduleSlug: "awareness",
    title: "Fear and complacency",
    opening: "Les Brown names the two quiet ways a life stops moving.",
    pillar: "Awareness",
    youtubeId: "8Fd06U-3TAY",
    start: 258,
    end: 338,
    speaker: "Les Brown",
    source: "It's Not Over Until You Win, Georgia Dome",
    takeaway:
      "Fear is loud. Complacency is comfortable, and it costs more. If the days feel safe and the future feels unchanged, that comfort is the signal, not the proof that you are fine.",
    practice: "Name which one is running the week: fear, or a routine that no longer asks anything of you.",
    exercise:
      "Write two lines. Line one: the thing you are afraid to disturb. Line two: the routine you have stopped questioning.",
    action: "This week, change one hour of the routine you wrote on line two.",
  },
  {
    slug: "the-birthday-shoeshine",
    moduleSlug: "awareness",
    title: "The birthday shoeshine story",
    opening: "Les Brown tells a story about what a small act revealed about how he saw himself.",
    pillar: "Awareness",
    youtubeId: "8Fd06U-3TAY",
    start: 473,
    end: 539,
    speaker: "Les Brown",
    source: "It's Not Over Until You Win, Georgia Dome",
    takeaway:
      "The way you let people treat you on an ordinary day is a report on the standard you have accepted. A next chapter starts when you notice that standard, not when someone else raises it.",
    practice: "Notice one place you settle because it has always been that way.",
    exercise: "Write the sentence, “I have been accepting ___.” Fill it with something specific from this month.",
    action: "Refuse that settlement once this week, in a sentence you actually say out loud.",
  },
  {
    slug: "what-drives-the-act",
    moduleSlug: "awareness",
    title: "What drives people to act",
    opening: "Tony Robbins starts with the force that moves a person from knowing to doing.",
    pillar: "Awareness",
    youtubeId: "BwFOwyoH-3g",
    start: 35,
    end: 150,
    speaker: "Tony Robbins",
    source: "Why We Do What We Do, TED",
    takeaway:
      "People do not move because a plan is reasonable. They move when the feeling of staying put becomes more expensive than the feeling of changing. Notice which feeling is actually in charge.",
    practice: "Separate the reason you give people from the feeling that makes you act.",
    exercise: "Finish this: “I say I want ___. What I feel when I do not move is ___.”",
    action: "Use that feeling as the start of one decision you make before the week ends.",
  },
  {
    slug: "the-gap-between-knowing-and-doing",
    moduleSlug: "awareness",
    title: "The gap between knowing and doing",
    opening: "Tony Robbins stays with the distance between information and a change in behavior.",
    pillar: "Awareness",
    youtubeId: "BwFOwyoH-3g",
    start: 180,
    end: 300,
    speaker: "Tony Robbins",
    source: "Why We Do What We Do, TED",
    takeaway:
      "Another idea will not close a gap that emotion is holding open. If you already know the next step and you are not taking it, the missing piece is not more information.",
    practice: "Stop collecting advice for a decision you have already understood.",
    exercise: "Write the step you have known for more than a month and have not taken. Under it, write the feeling that shows up when you get close.",
    action: "Do the first ten minutes of that step today, before you look for another explanation.",
  },
  {
    slug: "what-people-need",
    moduleSlug: "awareness",
    title: "Certainty, variety, and what people need",
    opening: "Tony Robbins names the needs people are trying to meet, often without saying so.",
    pillar: "Awareness",
    youtubeId: "BwFOwyoH-3g",
    start: 580,
    end: 730,
    speaker: "Tony Robbins",
    source: "Why We Do What We Do, TED",
    takeaway:
      "A role can look successful and still fail the need underneath it. If you know whether you are chasing certainty, variety, significance, connection, growth, or contribution, the next chapter gets easier to recognize.",
    practice: "Name the need the current chapter is feeding, and the need it is starving.",
    exercise: "Rank those six needs for this season of your life. Circle the one the calendar does not serve.",
    action: "Put one hour on the calendar this week that serves the circled need on purpose.",
  },
  {
    slug: "dropping-out-and-curiosity",
    moduleSlug: "reinvention",
    title: "Dropping out and following curiosity",
    opening: "Steve Jobs describes leaving the path he was supposed to stay on.",
    pillar: "Reinvention",
    youtubeId: "UF8uR6Z6KLc",
    start: 141,
    end: 204,
    speaker: "Steve Jobs",
    source: "Stanford commencement address, 2005",
    takeaway:
      "A detour is not a failure of discipline when it is how you follow the work that still has your attention. Reinvention often starts by dropping a requirement nobody can justify anymore.",
    practice: "Keep one curiosity even if it does not fit the current title.",
    exercise: "Write one subject you would study if it did not have to lead to a credential.",
    action: "Spend one hour on that subject this week, with nothing to show for it but the hour.",
  },
  {
    slug: "starting-over-after-apple",
    moduleSlug: "reinvention",
    title: "Starting over after Apple",
    opening: "Steve Jobs describes being publicly pushed out of the company he founded.",
    pillar: "Reinvention",
    youtubeId: "UF8uR6Z6KLc",
    start: 387,
    end: 500,
    speaker: "Steve Jobs",
    source: "Stanford commencement address, 2005",
    takeaway:
      "When a role ends, take inventory of what you still love doing and what you still do well. That helps you separate the loss of a position from the abilities you can carry into your next chapter.",
    practice: "Do not argue with the loss. Inventory what survived it.",
    exercise:
      "List the work you would keep doing even if the title, the office, and the org chart disappeared tomorrow. Circle the one item that still feels alive.",
    action:
      "Write down one skill you would keep using even if your current title disappeared. Put it to work on one small project this week.",
  },
  {
    slug: "calligraphy-and-the-macintosh",
    moduleSlug: "reinvention",
    title: "How calligraphy shaped the Macintosh",
    opening: "Steve Jobs connects a class that looked useless to a product people later recognized.",
    pillar: "Reinvention",
    youtubeId: "UF8uR6Z6KLc",
    start: 204,
    end: 332,
    speaker: "Steve Jobs",
    source: "Stanford commencement address, 2005",
    takeaway:
      "You cannot connect the dots forward. A skill that does not pay this year can become the difference in the work you do later. Keep the dot. Do not demand that it justify itself today.",
    practice: "Protect one practice that has no current return.",
    exercise: "Name a skill or study from your past that you dismissed as irrelevant. Write one way it could serve the work you want next.",
    action: "Use that old skill once this week, even in a small piece of the current work.",
  },
  {
    slug: "find-work-you-love",
    moduleSlug: "reinvention",
    title: "Find work you love",
    opening: "Steve Jobs talks about the work that is worth the rest of a life.",
    pillar: "Reinvention",
    youtubeId: "UF8uR6Z6KLc",
    start: 481,
    end: 534,
    speaker: "Steve Jobs",
    source: "Stanford commencement address, 2005",
    takeaway:
      "Loving the work is not a mood you wait for. It is a standard for what you are willing to keep doing. If the work does not deserve your life, the title will not make up the difference.",
    practice: "Judge the work, not the status attached to it.",
    exercise: "Write one sentence: “I would keep doing ___ even if nobody introduced me by my title.”",
    action: "Schedule a block this week that is only that work.",
  },
  {
    slug: "stay-hungry-stay-foolish",
    moduleSlug: "reinvention",
    title: "The farewell behind Stay Hungry, Stay Foolish",
    opening: "Steve Jobs closes on the farewell that stayed with him.",
    pillar: "Reinvention",
    youtubeId: "UF8uR6Z6KLc",
    start: 821,
    end: 888,
    speaker: "Steve Jobs",
    source: "Stanford commencement address, 2005",
    takeaway:
      "Stay hungry is a refusal to declare the current chapter finished. Stay foolish is permission to begin again without the costume of expertise. Both are decisions, not slogans.",
    practice: "Leave one thing unfinished on purpose so the next beginning has a door.",
    exercise: "Write what you would attempt if you were willing to look like a beginner again.",
    action: "Take the first public step of that attempt this week, even if it is only a conversation.",
  },
  {
    slug: "believe-the-dream-is-possible",
    moduleSlug: "mindset",
    title: "Believe the dream is possible",
    opening: "Les Brown opens on the decision to treat the dream as possible.",
    pillar: "Self-belief",
    youtubeId: "8Fd06U-3TAY",
    start: 43,
    end: 98,
    speaker: "Les Brown",
    source: "It's Not Over Until You Win, Georgia Dome",
    takeaway:
      "A dream you describe as unrealistic will not get your calendar. Belief, at this stage, is not a feeling. It is the decision to plan as if the outcome is allowed.",
    practice: "Speak about the next chapter in the present tense of a plan, not the past tense of a wish.",
    exercise: "Write the dream in one sentence, then write the first condition that would have to be true this month.",
    action: "Put that condition on the calendar as a dated task.",
  },
  {
    slug: "the-teacher-who-saw-him",
    moduleSlug: "mindset",
    title: "The teacher who saw his potential",
    opening: "Les Brown meets the teacher who challenged how he saw himself.",
    pillar: "Self-belief",
    youtubeId: "8Fd06U-3TAY",
    start: 1041,
    end: 1156,
    speaker: "Les Brown",
    source: "It's Not Over Until You Win, Georgia Dome",
    takeaway:
      "An old assessment can shape the opportunities you pursue long after the person who made it has moved on. Revisit the label and look for evidence of what you can do today.",
    practice: "Treat the old label as a hypothesis, and collect evidence against it.",
    exercise:
      "Name one label you still carry. Write down one recent experience that challenges it.",
    action:
      "Name one label you still carry. Write down one recent experience that challenges it, then take one step you’ve been putting off because of it.",
  },
  {
    slug: "how-encouragement-changes-belief",
    moduleSlug: "mindset",
    title: "How encouragement changes what you believe",
    opening: "Les Brown stays with what changes when someone speaks to the person you have not become yet.",
    pillar: "Self-belief",
    youtubeId: "8Fd06U-3TAY",
    start: 1156,
    end: 1294,
    speaker: "Les Brown",
    source: "It's Not Over Until You Win, Georgia Dome",
    takeaway:
      "Encouragement is not praise for what you already did. It is a picture of what you can carry. You can give yourself that picture in writing when no one else is in the room.",
    practice: "Write to the standard you are growing into, not the record you are defending.",
    exercise: "Write a six-line note to yourself as if a trusted teacher had watched your last month. Be specific about one strength.",
    action: "Read that note before the next hard conversation, and act on the strength it names.",
  },
  {
    slug: "the-power-of-a-positive-attitude",
    moduleSlug: "mindset",
    title: "The power of a positive attitude",
    opening: "Zig Ziglar begins with the difference attitude makes before talent does.",
    pillar: "Mindset",
    youtubeId: "AbsGvYcL-Po",
    start: 0,
    end: 120,
    speaker: "Zig Ziglar",
    source: "Attitude Makes All the Difference",
    takeaway:
      "Attitude is the interpretation you practice. It does not erase the facts. It decides which fact you will act on first, and that choice compounds.",
    practice: "Choose the first sentence you say about a problem. That sentence is the attitude.",
    exercise: "Take one current difficulty and write the sentence you usually open with. Then write a truer sentence that still leaves you a move.",
    action: "Use the second sentence the next time you describe that difficulty to someone else.",
  },
  {
    slug: "obstacles-and-mindset",
    moduleSlug: "mindset",
    title: "Approaching obstacles with the right mindset",
    opening: "Zig Ziglar talks about meeting an obstacle without handing it the whole story.",
    pillar: "Mindset",
    youtubeId: "AbsGvYcL-Po",
    start: 120,
    end: 285,
    speaker: "Zig Ziglar",
    source: "Attitude Makes All the Difference",
    takeaway:
      "An obstacle is information about the path, not a verdict on the person walking it. The mindset that helps is the one that asks what the obstacle is for, then takes the next small step anyway.",
    practice: "Ask what the obstacle is teaching before you ask whether to quit.",
    exercise: "Name one obstacle in the next chapter. Write what it is blocking, and one step that does not require it to disappear first.",
    action: "Take that step within forty-eight hours.",
  },
  {
    slug: "choose-your-future",
    moduleSlug: "courage",
    title: "Choose your future and protect your vision",
    opening: "Les Brown presses the choice of a future, and the discipline of protecting it.",
    pillar: "Courage",
    youtubeId: "8Fd06U-3TAY",
    start: 362,
    end: 473,
    speaker: "Les Brown",
    source: "It's Not Over Until You Win, Georgia Dome",
    takeaway:
      "A vision unprotected will be spent on other people’s urgency. Courage here is not a speech. It is the no that keeps the future you chose.",
    practice: "Protect the vision with a calendar, not only with enthusiasm.",
    exercise: "Write the future you are choosing in one sentence. Under it, write one request you will decline because it does not serve that sentence.",
    action: "Decline that request, or stop offering yourself for it, this week.",
  },
  {
    slug: "take-responsibility-and-try-again",
    moduleSlug: "courage",
    title: "Take responsibility and try again",
    opening: "Les Brown talks about owning the result and going back at the work.",
    pillar: "Courage",
    youtubeId: "8Fd06U-3TAY",
    start: 597,
    end: 666,
    speaker: "Les Brown",
    source: "It's Not Over Until You Win, Georgia Dome",
    takeaway:
      "Responsibility is the decision to try again without waiting for the conditions to apologize. The next attempt should be different in one specific way, or it is only a repeat.",
    practice: "Own the miss, then change one variable.",
    exercise: "Write a recent attempt that did not land. Write the one thing you will do differently on the next try.",
    action: "Make that next try before the week is over.",
  },
  {
    slug: "you-owe-you",
    moduleSlug: "courage",
    title: "You owe you",
    opening: "Eric Thomas opens on the debt you owe the person you are becoming.",
    pillar: "Courage",
    youtubeId: "SuP9wLuzOFQ",
    start: 0,
    end: 126,
    speaker: "Eric Thomas",
    source: "Best of Eric Thomas",
    takeaway:
      "You can be faithful to everyone else and still default on yourself. The debt is the work you already know is yours. Courage is paying it when nobody is collecting.",
    practice: "Put your own standard on the list of obligations.",
    exercise: "Write one promise you have made to yourself and broken. Write the smallest payment you can make on it this week.",
    action: "Make that payment on a day you choose now, and tell one person you did it.",
  },
  {
    slug: "lay-hold-of-it",
    moduleSlug: "courage",
    title: "Lay hold of it",
    opening: "Eric Thomas talks about taking hold of the life you keep describing.",
    pillar: "Courage",
    youtubeId: "SuP9wLuzOFQ",
    start: 679,
    end: 829,
    speaker: "Eric Thomas",
    source: "Best of Eric Thomas",
    takeaway:
      "A future you only admire is still someone else’s. Laying hold means your hands are on a task, a conversation, or a date. Admiration is not a grip.",
    practice: "Trade one hour of thinking about the future for one hour of contact with it.",
    exercise: "Name the future in five words. Under it, write the physical action that would prove you have taken hold.",
    action: "Do that action once this week.",
  },
  {
    slug: "separate-yourself",
    moduleSlug: "courage",
    title: "Separate yourself",
    opening: "Eric Thomas talks about the separation required to become who you said you would be.",
    pillar: "Courage",
    youtubeId: "SuP9wLuzOFQ",
    start: 1175,
    end: 1294,
    speaker: "Eric Thomas",
    source: "Best of Eric Thomas",
    takeaway:
      "Separation is not contempt for people. It is a boundary around the hours your next standard requires. Without that boundary, the old room sets the pace.",
    practice: "Choose the hours before you choose the company.",
    exercise: "Write one environment, habit, or conversation that pulls you back to the old standard.",
    action: "Remove yourself from it for one week and notice what the time gets used for.",
  },
  {
    slug: "the-guru-story",
    moduleSlug: "mastery",
    title: "The guru story",
    opening: "Eric Thomas tells the story of the person who went looking for an answer and was sent back to the work.",
    pillar: "Discipline",
    youtubeId: "SuP9wLuzOFQ",
    start: 126,
    end: 306,
    speaker: "Eric Thomas",
    source: "Best of Eric Thomas",
    takeaway:
      "The search for a secret is often a delay. Mastery begins when you return to the practice you already understand and do it longer than your mood lasts.",
    practice: "Stop shopping for a method until the current one has been worked.",
    exercise: "Write the practice you already know would change the result if you did it daily for thirty days.",
    action: "Do it today, and put the next six days on the calendar before you go to bed.",
  },
  {
    slug: "honor-thy-craft",
    moduleSlug: "mastery",
    title: "Honor thy craft",
    opening: "Eric Thomas talks about treating the craft as something you owe your best hour.",
    pillar: "Discipline",
    youtubeId: "SuP9wLuzOFQ",
    start: 306,
    end: 456,
    speaker: "Eric Thomas",
    source: "Best of Eric Thomas",
    takeaway:
      "Honoring the craft means the work gets your full attention even when the audience is small. The standard is set in private. The public result arrives later.",
    practice: "Give the craft one uninterrupted block before you give it leftovers.",
    exercise: "Name your craft in this season in three words. Write the hour of the day it will get before email and other people’s requests.",
    action: "Keep that hour on three days this week.",
  },
  {
    slug: "lion-or-gazelle",
    moduleSlug: "mastery",
    title: "Lion or gazelle",
    opening: "Eric Thomas uses the morning both animals have to run.",
    pillar: "Discipline",
    youtubeId: "SuP9wLuzOFQ",
    start: 542,
    end: 679,
    speaker: "Eric Thomas",
    source: "Best of Eric Thomas",
    takeaway:
      "The morning does not care about your reason. Discipline is the decision to begin before the feeling arrives. Waiting to feel ready is how the day gets spent by someone else.",
    practice: "Start the important work before you negotiate with it.",
    exercise: "Write the first task of tomorrow and the time it starts. Make the task small enough that mood cannot veto it.",
    action: "Begin at that time tomorrow, and record whether you did.",
  },
  {
    slug: "nothing-funny",
    moduleSlug: "mastery",
    title: "Nothing funny",
    opening: "Eric Thomas draws a line between entertainment and the work that has to be taken seriously.",
    pillar: "Discipline",
    youtubeId: "SuP9wLuzOFQ",
    start: 1433,
    end: 1583,
    speaker: "Eric Thomas",
    source: "Best of Eric Thomas",
    takeaway:
      "You can laugh and still refuse to joke about the standard. The work of a next chapter is not content. It is a practice that gets worse when you treat it lightly.",
    practice: "Keep one part of the work off-limits to irony.",
    exercise: "Write the standard you have been joking about. Write what “done” looks like for it this week.",
    action: "Meet that definition of done once, with no audience.",
  },
  {
    slug: "setting-goals-and-taking-action",
    moduleSlug: "mastery",
    title: "Setting goals and taking action",
    opening: "Zig Ziglar connects a goal to the action that makes it real.",
    pillar: "Discipline",
    youtubeId: "AbsGvYcL-Po",
    start: 690,
    end: 840,
    speaker: "Zig Ziglar",
    source: "Attitude Makes All the Difference",
    takeaway:
      "A goal without a dated action is a preference. Discipline turns the goal into a behavior you can miss, which means you can also keep it.",
    practice: "Every goal gets a date and a first action, or it is not a goal yet.",
    exercise: "Write one goal for the next thirty days. Under it, write the action that happens in the next forty-eight hours.",
    action: "Do that action, then write the date of the next one.",
  },
  {
    slug: "the-morning-question",
    moduleSlug: "time",
    title: "The question Jobs asked himself each morning",
    opening: "Steve Jobs describes the question he used to decide how to spend a day.",
    pillar: "Time stewardship",
    youtubeId: "UF8uR6Z6KLc",
    start: 538,
    end: 603,
    speaker: "Steve Jobs",
    source: "Stanford commencement address, 2005",
    takeaway:
      "A morning question is a filter, not a mood. If the day ahead would not be the one you want counted, you still have time to change the first appointment.",
    practice: "Ask the question before the calendar asks you.",
    exercise: "Write the question you will ask tomorrow morning. Under it, write the appointment you would move if the answer is no.",
    action: "Ask it tomorrow before you open a message, and move or keep that appointment on purpose.",
  },
  {
    slug: "your-time-is-limited",
    moduleSlug: "time",
    title: "Your time is limited",
    opening: "Steve Jobs says the time is limited, and someone else’s life is a poor use of it.",
    pillar: "Time stewardship",
    youtubeId: "UF8uR6Z6KLc",
    start: 753,
    end: 789,
    speaker: "Steve Jobs",
    source: "Stanford commencement address, 2005",
    takeaway:
      "Limited time is not a slogan about hustle. It is a reason to stop living a script you did not write. The hours you give to other people’s expectations are hours you do not get back.",
    practice: "Spend the scarce hours on the life you would actually claim.",
    exercise: "List three recurring commitments. Mark the one that belongs to someone else’s life more than yours.",
    action: "Reduce that commitment by one occurrence this week.",
  },
  {
    slug: "a-simple-time-tool",
    moduleSlug: "time",
    title: "A simple time-management tool",
    opening: "Laura Vanderkam offers a plain tool for seeing where the hours go.",
    pillar: "Time stewardship",
    youtubeId: "ccY2DaPEB9s",
    start: 557,
    end: 677,
    speaker: "Laura Vanderkam",
    source: "Stop Wasting Your Time, The Mel Robbins Podcast",
    takeaway:
      "You cannot steward time you have not looked at. A simple record of the hours beats a complicated system you will not keep. The tool is only useful if you tell the truth in it.",
    practice: "Track before you optimize.",
    exercise: "For one day, write down what you did in each hour from waking to sleep. Do not decorate it.",
    action: "Circle the hour that most surprised you, and decide what that hour is for tomorrow.",
  },
  {
    slug: "why-follow-through-breaks-down",
    moduleSlug: "time",
    title: "Why follow-through breaks down",
    opening: "Laura Vanderkam talks about the point where a plan stops surviving contact with the week.",
    pillar: "Time stewardship",
    youtubeId: "ccY2DaPEB9s",
    start: 3079,
    end: 3249,
    speaker: "Laura Vanderkam",
    source: "Stop Wasting Your Time, The Mel Robbins Podcast",
    takeaway:
      "Follow-through breaks when the plan needs a version of you that the week does not contain. A smaller plan you can finish is worth more than a perfect plan you abandon on Wednesday.",
    practice: "Shrink the commitment until the real week can hold it.",
    exercise: "Take one goal you have dropped. Rewrite it as a task that fits inside the worst day of your week.",
    action: "Do that smaller task on your busiest day this week.",
  },
  {
    slug: "time-for-yourself",
    moduleSlug: "time",
    title: "Making time for yourself when you are busy",
    opening: "Laura Vanderkam talks about finding time that busy people insist they do not have.",
    pillar: "Time stewardship",
    youtubeId: "ccY2DaPEB9s",
    start: 3604,
    end: 3754,
    speaker: "Laura Vanderkam",
    source: "Stop Wasting Your Time, The Mel Robbins Podcast",
    takeaway:
      "Busy is not the same as full. Time for yourself is a scheduled claim, not the leftover after everyone else is served. If it is not on the calendar, it is a wish.",
    practice: "Book your own hour with the same seriousness as a meeting you would not miss.",
    exercise: "Find a ninety-minute block in the next seven days. Write what it is for, in one line that is about your next chapter.",
    action: "Put that block on the calendar tonight and keep it.",
  },
  {
    slug: "expect-setbacks",
    moduleSlug: "resilience",
    title: "Expect setbacks along the way",
    opening: "Les Brown says the road includes setbacks, and that fact is not news.",
    pillar: "Resilience",
    youtubeId: "8Fd06U-3TAY",
    start: 125,
    end: 175,
    speaker: "Les Brown",
    source: "It's Not Over Until You Win, Georgia Dome",
    takeaway:
      "A setback you expected can still hurt, but it does not get to end the attempt. Resilience is the plan you wrote for the day after, before the day after arrives.",
    practice: "Decide the next move before you need it.",
    exercise: "Write the setback most likely to show up in the next month, and the first action you will take the day after it does.",
    action: "Tell one person that plan, so it exists outside your head.",
  },
  {
    slug: "the-decision-to-keep-going",
    moduleSlug: "resilience",
    title: "Hard times and the decision to keep going",
    opening: "Les Brown talks about hard times and the decision that has to be made inside them.",
    pillar: "Perseverance",
    youtubeId: "8Fd06U-3TAY",
    start: 839,
    end: 994,
    speaker: "Les Brown",
    source: "It's Not Over Until You Win, Georgia Dome",
    takeaway:
      "Hard times do not negotiate. The decision to keep going is made while the evidence is still against you. Waiting to feel hopeful is a way of stopping.",
    practice: "Make the decision in a sentence you can repeat on a bad morning.",
    exercise: "Write: “If this gets harder, I will still ___.” Fill the blank with an action, not a feeling.",
    action: "Do that action once this week while something is still unresolved.",
  },
  {
    slug: "a-reward-for-your-pain",
    moduleSlug: "resilience",
    title: "Get a reward for your pain",
    opening: "Eric Thomas talks about refusing to let pain pass through you without a return.",
    pillar: "Resilience",
    youtubeId: "SuP9wLuzOFQ",
    start: 1944,
    end: 2074,
    speaker: "Eric Thomas",
    source: "Best of Eric Thomas",
    takeaway:
      "Pain that teaches nothing will visit again. The reward is the skill, the boundary, or the story you can now hand to someone else. Name the reward or the pain was only damage.",
    practice: "Extract one usable lesson before you move on.",
    exercise: "Write a hard season in one line. Under it, write the one thing you can do now that you could not do before it.",
    action: "Use that ability for someone else, or for the next chapter, once this week.",
  },
  {
    slug: "let-it-destroy-you",
    moduleSlug: "resilience",
    title: "Let it destroy you",
    opening: "Eric Thomas talks about letting a hard season break the version of you that cannot continue.",
    pillar: "Resilience",
    youtubeId: "SuP9wLuzOFQ",
    start: 2074,
    end: 2236,
    speaker: "Eric Thomas",
    source: "Best of Eric Thomas",
    takeaway:
      "Some versions of you have to end for the next one to work. That is not self-destruction. It is the retirement of a habit, a role, or a story that the hard season already proved cannot carry you.",
    practice: "Let the old version go on purpose, instead of waiting for it to be taken.",
    exercise: "Write one habit or identity the last hard season showed you cannot keep.",
    action: "Stop that habit for seven days and write what replaced the hour.",
  },
  {
    slug: "staying-motivated-through-tough-times",
    moduleSlug: "resilience",
    title: "Staying motivated through tough times",
    opening: "Zig Ziglar talks about motivation that has to survive a hard stretch.",
    pillar: "Resilience",
    youtubeId: "AbsGvYcL-Po",
    start: 480,
    end: 630,
    speaker: "Zig Ziglar",
    source: "Attitude Makes All the Difference",
    takeaway:
      "Motivation that depends on good news will leave when the news does. What stays is a reason you wrote down, and a next action small enough to do on a bad day.",
    practice: "Prepare the bad-day version of the work.",
    exercise: "Write your reason in one sentence. Write the ten-minute version of the work you can do when you do not feel like it.",
    action: "Do the ten-minute version the next time the day goes against you.",
  },
  {
    slug: "write-down-your-reasons",
    moduleSlug: "vision",
    title: "Write down your reasons for pursuing the dream",
    opening: "Les Brown tells you to write the reasons, because memory will not hold them.",
    pillar: "Vision",
    youtubeId: "8Fd06U-3TAY",
    start: 1294,
    end: 1361,
    speaker: "Les Brown",
    source: "It's Not Over Until You Win, Georgia Dome",
    takeaway:
      "A reason that lives only in your head will lose to the nearest distraction. Written reasons are how a vision survives a tired Thursday.",
    practice: "Write the reasons where you will see them on a hard day.",
    exercise: "List five reasons the next chapter matters. At least two of them should name a person other than you.",
    action: "Put the list where you make decisions, and read it before the next time you are tempted to delay.",
  },
  {
    slug: "greatness-is-upon-you",
    moduleSlug: "vision",
    title: "Greatness is upon you",
    opening: "Eric Thomas talks about a standard that is already close enough to claim.",
    pillar: "Vision",
    youtubeId: "SuP9wLuzOFQ",
    start: 1294,
    end: 1433,
    speaker: "Eric Thomas",
    source: "Best of Eric Thomas",
    takeaway:
      "Greatness, in practice, is the work you are already near. The vision is not a distant personality. It is the next honest use of the ability you have today.",
    practice: "Claim the standard by doing the work at that standard once.",
    exercise: "Write what “greatness” means in your actual craft this month, in one observable result.",
    action: "Produce that result once, at a size you can finish this week.",
  },
  {
    slug: "the-to-go-plate",
    moduleSlug: "vision",
    title: "To-go plate",
    opening: "Eric Thomas uses the idea of taking something with you from the table.",
    pillar: "Vision",
    youtubeId: "SuP9wLuzOFQ",
    start: 1684,
    end: 1834,
    speaker: "Eric Thomas",
    source: "Best of Eric Thomas",
    takeaway:
      "A room is wasted if you leave with nothing you can use. Vision gets specific when you decide, before you walk out, what you are taking with you.",
    practice: "Leave every serious conversation with one thing you will do.",
    exercise: "After your next meeting or talk, write the one idea you are taking and the one action it requires.",
    action: "Do that action within a day of the conversation.",
  },
  {
    slug: "how-attitude-shapes-success",
    moduleSlug: "vision",
    title: "How attitude shapes success",
    opening: "Zig Ziglar connects attitude to the results a person is willing to pursue.",
    pillar: "Vision",
    youtubeId: "AbsGvYcL-Po",
    start: 285,
    end: 435,
    speaker: "Zig Ziglar",
    source: "Attitude Makes All the Difference",
    takeaway:
      "The opportunities you can see are limited by the attitude you bring into the room. A vision of the next chapter has to be large enough to survive your own first objection.",
    practice: "Hear your first objection, then ask what would still be worth doing if it were true.",
    exercise: "Write the next opportunity you are considering. Write your first objection beside it. Write one step that remains wise even if the objection is fair.",
    action: "Take that step this week.",
  },
  {
    slug: "personal-lessons-for-success",
    moduleSlug: "vision",
    title: "Personal lessons for success",
    opening: "Zig Ziglar offers lessons that only matter if you apply them to your own life.",
    pillar: "Vision",
    youtubeId: "AbsGvYcL-Po",
    start: 840,
    end: 990,
    speaker: "Zig Ziglar",
    source: "Attitude Makes All the Difference",
    takeaway:
      "A lesson you admire and do not apply is entertainment. Vision becomes personal when you choose one lesson and attach it to your actual next chapter.",
    practice: "Take one idea home. Leave the rest.",
    exercise: "Write the single lesson from this talk that fits your next ninety days. Write where it shows up in your week.",
    action: "Apply it once, in that place, before you watch anything else.",
  },
  {
    slug: "challenge-yourself",
    moduleSlug: "leadership",
    title: "Challenge yourself",
    opening: "John C. Maxwell gives a short lesson on the standard a leader has to raise first.",
    pillar: "Leadership",
    youtubeId: "sHNDQ9HW1eA",
    start: 0,
    end: 129,
    speaker: "John C. Maxwell",
    source: "Minute with Maxwell",
    takeaway:
      "People will not outgrow a leader who has stopped challenging himself. The challenge you avoid becomes the ceiling of the people who are watching how you work.",
    practice: "Raise your own standard in public enough that someone else can see it.",
    exercise: "Write one area where you have stopped asking more of yourself. Write the challenge you will take on for the next two weeks.",
    action: "Tell one person the challenge, and report the result to them on a date you set today.",
  },
  {
    slug: "why-some-leaders-inspire",
    moduleSlug: "leadership",
    title: "Why some leaders inspire action",
    opening: "Simon Sinek opens on why some leaders can move people and others cannot.",
    pillar: "Purpose",
    youtubeId: "u4ZoJKF_VuA",
    start: 22,
    end: 100,
    speaker: "Simon Sinek",
    source: "Start With Why, TEDxPugetSound",
    takeaway:
      "People follow a purpose they can feel, not a list of features. If you lead with what you do, you get compliance. If you lead with why it matters, you get a choice.",
    practice: "Say why before you say what.",
    exercise: "Write the why of your next chapter in one sentence a stranger could repeat. Do not use your job title in the sentence.",
    action: "Open your next conversation about the work with that sentence.",
  },
  {
    slug: "the-golden-circle",
    moduleSlug: "leadership",
    title: "The Golden Circle",
    opening: "Simon Sinek draws the order: why, then how, then what.",
    pillar: "Purpose",
    youtubeId: "u4ZoJKF_VuA",
    start: 105,
    end: 225,
    speaker: "Simon Sinek",
    source: "Start With Why, TEDxPugetSound",
    takeaway:
      "Most people talk from the outside in. They start with the product and hope the purpose is obvious. Leaders who move people start in the center and let the work prove it.",
    practice: "Order the message: why, how, what.",
    exercise: "Write three lines about your work. Line one is why. Line two is how. Line three is what. Do not let line three come first.",
    action: "Use those three lines, in that order, the next time you explain what you are building.",
  },
  {
    slug: "the-purpose-first-apple-pitch",
    moduleSlug: "leadership",
    title: "How a purpose-first message changes the pitch",
    opening: "Simon Sinek rewrites a familiar pitch so the purpose comes first.",
    pillar: "Purpose",
    youtubeId: "u4ZoJKF_VuA",
    start: 237,
    end: 326,
    speaker: "Simon Sinek",
    source: "Start With Why, TEDxPugetSound",
    takeaway:
      "A pitch that starts with the product asks people to care about your features. A pitch that starts with the purpose asks them to recognize themselves. The second one is how a leader recruits belief.",
    practice: "Rewrite the offer so the first sentence is the cause, not the catalog.",
    exercise: "Write your current explanation of what you do. Then rewrite the first sentence so it states the purpose.",
    action: "Use the rewritten first sentence with one real person this week.",
  },
  {
    slug: "why-people-choose-to-follow",
    moduleSlug: "leadership",
    title: "Why people choose to follow",
    opening: "Simon Sinek explains the choice people make when they follow a leader.",
    pillar: "Purpose",
    youtubeId: "u4ZoJKF_VuA",
    start: 915,
    end: 1065,
    speaker: "Simon Sinek",
    source: "Start With Why, TEDxPugetSound",
    takeaway:
      "People do not follow you because you outrank them. They follow because your why gives their work a place to belong. If you cannot say that why, you are managing tasks, not leading.",
    practice: "Give people a reason that is larger than the assignment.",
    exercise: "Write why someone other than you would choose this work. Use their benefit, not your ambition.",
    action: "Say that reason to one person you hope will build with you.",
  },
  {
    slug: "love-conquers",
    moduleSlug: "legacy",
    title: "Love conquers",
    opening: "Eric Thomas talks about a force that outlasts talent when the work is for other people.",
    pillar: "Contribution",
    youtubeId: "SuP9wLuzOFQ",
    start: 887,
    end: 1037,
    speaker: "Eric Thomas",
    source: "Best of Eric Thomas",
    takeaway:
      "Skill gets you into the work. Care is what makes the work worth handing on. A legacy that is only impressive will not be continued by people who do not feel looked after.",
    practice: "Let the people know the work is for them, not only for the score.",
    exercise: "Write the name of one person your next chapter is meant to serve. Write what they will be able to do if you follow through.",
    action: "Tell that person, or do the first thing that serves them, this week.",
  },
  {
    slug: "resourcefulness-under-pressure",
    moduleSlug: "legacy",
    title: "Resourcefulness under pressure",
    opening: "Tony Robbins distinguishes the resources you have from the resourcefulness you can bring.",
    pillar: "Execution",
    youtubeId: "BwFOwyoH-3g",
    start: 315,
    end: 435,
    speaker: "Tony Robbins",
    source: "Why We Do What We Do, TED",
    takeaway:
      "Pressure reveals whether you are waiting for more resources or using the ones already in the room. Execution is resourcefulness: a question, a person, a tool you have not put to work.",
    practice: "Before you ask for more, list what you can use today.",
    exercise: "Write the result you want in the next two weeks. List three resources you already have. Circle the one you have not used.",
    action: "Use the circled resource before you ask anyone for something new.",
  },
  {
    slug: "the-thanksgiving-that-shaped-giving",
    moduleSlug: "legacy",
    title: "The Thanksgiving experience that shaped his giving",
    opening: "Tony Robbins tells the Thanksgiving story that changed how he understood giving.",
    pillar: "Contribution",
    youtubeId: "BwFOwyoH-3g",
    start: 845,
    end: 991,
    speaker: "Tony Robbins",
    source: "Why We Do What We Do, TED",
    takeaway:
      "A tradition of giving usually starts as one concrete meal, one family, one day. The scale comes later. The legacy starts when the act is specific enough to repeat.",
    practice: "Begin with a person and a date, not with a program.",
    exercise: "Write one act of practical help you could repeat every year, or every month, without a committee.",
    action: "Do it once this month and write the date you will do it again.",
  },
  {
    slug: "giving-people-can-join",
    moduleSlug: "legacy",
    title: "How giving grew from a personal act",
    opening: "Tony Robbins describes giving privately, then bringing other people into it.",
    pillar: "Contribution",
    youtubeId: "BwFOwyoH-3g",
    start: 991,
    end: 1050,
    speaker: "Tony Robbins",
    source: "Why We Do What We Do, TED",
    takeaway:
      "Giving becomes easier to sustain when it starts with a specific person and a practical action. Once you understand what helps, you can repeat it and invite others to participate.",
    practice: "Do it yourself once, then make a seat for someone else.",
    exercise: "Name the person, the help, and the hour. Then name one person you could invite to do it with you.",
    action:
      "Choose one person who could benefit from something you’ve learned. Offer a specific hour, introduction, or resource this week.",
  },
  {
    slug: "perseverance-in-the-goal",
    moduleSlug: "legacy",
    title: "Perseverance in pursuing your goals",
    opening: "Zig Ziglar closes on staying with a goal long enough for it to become something other people can stand on.",
    pillar: "Legacy",
    youtubeId: "AbsGvYcL-Po",
    start: 990,
    end: 1080,
    speaker: "Zig Ziglar",
    source: "Attitude Makes All the Difference",
    takeaway:
      "Perseverance is how a private goal becomes a legacy. People cannot inherit a plan you quit. They can inherit a practice you kept when it was ordinary.",
    practice: "Keep the goal visible, and keep the practice smaller than your excuses.",
    exercise: "Write the goal you want someone else to be able to continue. Write the weekly practice that would still be there if you missed a month of inspiration.",
    action: "Do that practice this week, and show the record to one person who might carry it later.",
  },
];

/** YouTube reports these uploads as not found, so no clip is played from them. */
export const unavailableVideos = new Set(["AbsGvYcL-Po"]);

/** Each story runs this many times longer than its review window, so the point has room to land. */
export const CLIP_STRETCH = 2;

/** Confirmed runtimes in seconds. A stretched clip never runs past the end of its video. */
const videoLengths: Record<string, number> = {
  UF8uR6Z6KLc: 904,
  SuP9wLuzOFQ: 2508,
  "BwFOwyoH-3g": 1393,
  ccY2DaPEB9s: 4899,
  sHNDQ9HW1eA: 129,
};

export function stretchedEnd(youtubeId: string, start: number, end: number) {
  const stretched = start + (end - start) * CLIP_STRETCH;
  const limit = videoLengths[youtubeId];
  return limit ? Math.min(stretched, limit) : stretched;
}

const foundationLessons: Lesson[] = drafts.map((draft, index) => ({
  slug: draft.slug,
  number: index + 1,
  moduleSlug: draft.moduleSlug,
  title: draft.title,
  opening: draft.opening,
  pillar: draft.pillar,
  clip: unavailableVideos.has(draft.youtubeId)
    ? undefined
    : {
        youtubeId: draft.youtubeId,
        start: draft.start,
        end: stretchedEnd(draft.youtubeId, draft.start, draft.end),
        speaker: draft.speaker,
        source: draft.source,
        sourceUrl: `https://www.youtube.com/watch?v=${draft.youtubeId}&t=${draft.start}s`,
      },
  takeaway: draft.takeaway,
  practice: draft.practice,
  exercise: draft.exercise,
  action: draft.action,
}));

export const lessons: Lesson[] = [...foundationLessons, ...buildVoiceLessons(foundationLessons.length + 1)];

export type SpeakerEntry = { name: string; lessons: Lesson[]; videos: { id: string; title: string; channel: string }[]; role?: string };

/** Everyone the Academy features, with the lessons they appear in. Story speakers and featured voices merge by name. */
export function speakerIndex(): SpeakerEntry[] {
  const byName = new Map<string, SpeakerEntry>();
  const entry = (name: string) => {
    if (!byName.has(name)) byName.set(name, { name, lessons: [], videos: [] });
    return byName.get(name)!;
  };
  drafts.forEach((draft, index) => {
    entry(draft.speaker).lessons.push(lessons[index]);
  });
  for (const voice of voices) {
    const item = entry(voice.name);
    item.role = voice.role;
    item.videos = voice.videos;
    item.lessons.push(...lessons.filter((lesson) => lesson.featured?.name === voice.name));
  }
  return [...byName.values()];
}

export function getModule(slug: string) {
  return modules.find((module) => module.slug === slug) ?? null;
}

export function lessonsInModule(slug: string) {
  return lessons.filter((item) => item.moduleSlug === slug);
}

export function getLesson(slug: string) {
  return lessons.find((item) => item.slug === slug) ?? null;
}

export function moduleForLesson(lessonSlug: string) {
  return getModule(getLesson(lessonSlug)?.moduleSlug ?? "");
}

export function adjacentLessons(slug: string) {
  const index = lessons.findIndex((item) => item.slug === slug);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: lessons[index - 1] ?? null,
    next: lessons[index + 1] ?? null,
  };
}
