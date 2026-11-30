import type { Lesson, Module } from "./types";

export const modules: Module[] = [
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

const lesson = (
  partial: Lesson,
): Lesson => partial;

export const lessons: Lesson[] = [
  lesson({
    slug: "the-inventory",
    number: 1,
    moduleSlug: "awareness",
    title: "The inventory you keep skipping",
    opening: "A next chapter starts with a count of what is already in the room.",
    pillar: "Awareness",
    takeaway:
      "People postpone a change because they have never written down the four things that decide whether it is possible: income, runway, assets that are not cash, and the hours they actually control. A mood is not an inventory.",
    practice: "Use four columns and no commentary. Facts first.",
    exercise:
      "On one page, list your income streams, how long you could last if the main one stopped, the people and skills you can call on, and the waking hours each week that are truly yours.",
    action: "Finish the four-column inventory before the week is over, and circle the column that surprised you.",
  }),
  lesson({
    slug: "the-hour-that-no-longer-fits",
    number: 2,
    moduleSlug: "awareness",
    title: "The hour that no longer fits",
    opening: "The schedule can stay full long after the work has stopped fitting.",
    pillar: "Awareness",
    takeaway:
      "A role can still pay you and still be finished. The sign is not drama. It is the hour you dread that used to be ordinary, repeated often enough that you have started arranging your life around avoiding it.",
    practice: "Name the hour, not the whole career.",
    exercise:
      "Recall the last two weeks. Write the recurring block of time that leaves you smaller, and what you tell yourself in order to get through it.",
    action: "Name that hour out loud to one person who will not talk you out of what you noticed.",
  }),
  lesson({
    slug: "what-envy-names",
    number: 3,
    moduleSlug: "awareness",
    title: "What envy is trying to name",
    opening: "Envy is often a badly labeled interest.",
    pillar: "Awareness",
    takeaway:
      "The life you resent in someone else is sometimes a clue about a capacity you have stopped claiming. The useful question is not why they have it. It is which piece of it you would still want if the comparison disappeared.",
    practice: "Strip the envy down to a verb: teach, build, care, make, lead, restore.",
    exercise:
      "Write the name of one person whose chapter you have envied. Under it, write the single activity in their week you would take if you could take only one.",
    action: "Schedule thirty minutes this week to try that activity at a small scale.",
  }),
  lesson({
    slug: "the-room-you-leave-smaller",
    number: 4,
    moduleSlug: "awareness",
    title: "The room you leave smaller",
    opening: "Some rooms take more than they return, and the body keeps the receipt.",
    pillar: "Awareness",
    takeaway:
      "After a certain age, recovery time is data. If you leave a meeting, a client, or a family pattern consistently less like yourself, that room is telling you something about fit. Staying is a decision, not a fate.",
    practice: "Track energy for five days, not opinions.",
    exercise:
      "After each significant conversation this week, mark it plus or minus. Do not explain the mark until you have ten of them.",
    action: "Decline or shorten one repeat room that has been a minus for you.",
  }),
  lesson({
    slug: "restlessness-is-a-signal",
    number: 5,
    moduleSlug: "awareness",
    title: "Restlessness is a signal",
    opening: "Restlessness at midlife is often competence with nowhere left to go.",
    pillar: "Awareness",
    takeaway:
      "People call it boredom, ingratitude, or a crisis. Often it is unused capacity. You are good at the current work, and the current work no longer uses what you have become. That is a recognition, not a failure of loyalty.",
    practice: "Separate gratitude for the past from a decision about the next year.",
    exercise:
      "Finish this sentence in writing, without polishing it: “I am grateful for this chapter, and I am restless because…”",
    action: "Read that sentence once a day for three days and add one line each time it gets more specific.",
  }),
  lesson({
    slug: "when-the-title-is-gone",
    number: 6,
    moduleSlug: "reinvention",
    title: "When the title is gone",
    opening: "Steve Jobs describes being publicly pushed out of the company he founded.",
    pillar: "Reinvention",
    clip: {
      youtubeId: "UF8uR6Z6KLc",
      start: 387,
      end: 500,
      speaker: "Steve Jobs",
      source: "Stanford commencement address, 2005",
      sourceUrl: "https://www.youtube.com/watch?v=UF8uR6Z6KLc&t=387s",
    },
    takeaway:
      "When a role ends, take inventory of what you still love doing and what you still do well. That helps you separate the loss of a position from the abilities you can carry into your next chapter.",
    practice: "Do not argue with the loss. Inventory what survived it.",
    exercise:
      "List the work you would keep doing even if the title, the office, and the org chart disappeared tomorrow. Circle the one item that still feels alive.",
    action: "Write down one skill you would keep using even if your current title disappeared. Put it to work on one small project this week.",
  }),
  lesson({
    slug: "the-old-costume",
    number: 7,
    moduleSlug: "reinvention",
    title: "The costume of the old role",
    opening: "A title can keep speaking after you have taken it off.",
    pillar: "Reinvention",
    takeaway:
      "People introduce themselves with a role that ended years ago because the role once made them legible. A next chapter needs a plainer introduction: what you do now, for whom, and why it matters. The old costume is not a crime. It is just no longer the work.",
    practice: "Lead with the work, not the former rank.",
    exercise:
      "Write a two-sentence introduction that does not use your best-known former title. Say it to someone this week and notice what you rush to add.",
    action: "Use that introduction once, in a real conversation, before you explain your history.",
  }),
  lesson({
    slug: "beginner-on-purpose",
    number: 8,
    moduleSlug: "reinvention",
    title: "Beginner on purpose",
    opening: "Mastery in one room can make the next room feel like a demotion.",
    pillar: "Reinvention",
    takeaway:
      "The heaviness Jobs named is real: success makes a beginner’s mistake feel public. The next chapter often requires a season of being less sure, on purpose, in a room where your old rank does not count. That season is the tuition, not the verdict.",
    practice: "Pick a skill small enough that looking unskilled is survivable.",
    exercise:
      "Choose one skill your next chapter needs that you do not yet have. Book the first lesson, class, or practice hour.",
    action: "Put that first session on the calendar within seven days and tell one person you are a beginner at it.",
  }),
  lesson({
    slug: "the-work-you-would-still-do",
    number: 9,
    moduleSlug: "reinvention",
    title: "The work you would still do",
    opening: "Affection for the work is a better compass than affection for the status.",
    pillar: "Reinvention",
    takeaway:
      "Asked what they would keep, many people name a task buried inside the job: the teaching, the repair, the deal, the care, the making. That task is often the seed of the next chapter. The title was the container. The task is the craft.",
    practice: "Follow the task you do not need to be asked to start.",
    exercise:
      "Look at the last month. Write three pieces of work you started without being prompted. Star the one you would do with no audience.",
    action: "Give that starred task two focused hours this week, outside the job that usually contains it.",
  }),
  lesson({
    slug: "a-name-that-is-not-the-job",
    number: 10,
    moduleSlug: "reinvention",
    title: "A name that is not the job",
    opening: "You are allowed to be someone the résumé does not fully cover.",
    pillar: "Reinvention",
    takeaway:
      "A long career teaches people to answer “Who are you?” with a function. The next chapter gets easier to recognize when you can name a contribution that would still be true in a different building. Identity is not a rebrand. It is a sentence you can stand in.",
    practice: "One sentence. No slogan.",
    exercise:
      "Draft: “I am the person who…” Finish it with a contribution, not a department.",
    action: "Put that sentence where you will see it each morning for the next seven days, and revise it once if it sounds like a poster.",
  }),
  lesson({
    slug: "the-label-that-outlived-its-author",
    number: 11,
    moduleSlug: "mindset",
    title: "The label that outlived its author",
    opening: "Les Brown meets the teacher who challenged the way he saw himself.",
    pillar: "Self-belief",
    clip: {
      youtubeId: "8Fd06U-3TAY",
      start: 1041,
      end: 1191,
      speaker: "Les Brown",
      source: "Story of the teacher who challenged his label",
      sourceUrl: "https://www.youtube.com/watch?v=8Fd06U-3TAY&t=1041s",
    },
    takeaway:
      "An old assessment can shape the opportunities you pursue long after the person who made it has moved on. Revisit the label and look for evidence of what you can do today.",
    practice: "Treat the old label as a claim, and claims can be checked.",
    exercise:
      "Write the sentence someone used to describe your limit. Next to it, write one result from the last two years that the sentence cannot explain.",
    action: "Name one label you still carry. Write down one recent experience that challenges it, then take one step you’ve been putting off because of it.",
  }),
  lesson({
    slug: "the-story-in-the-car",
    number: 12,
    moduleSlug: "mindset",
    title: "The story you tell in the car",
    opening: "The most repeated story about you is the one you tell with no one else in the car.",
    pillar: "Self-belief",
    takeaway:
      "A private monologue becomes a plan. If the drive home is a rehearsal of why you cannot start, the week will obey it. You do not have to replace it with cheerfulness. You do have to hear it accurately enough to edit one line.",
    practice: "Catch the sentence. Do not debate it yet.",
    exercise:
      "On the next drive or walk, notice the sentence you use on yourself. Write it down the moment you arrive.",
    action: "Rewrite that sentence so it is still honest and no longer a closed door. Use the new line once before a hard task.",
  }),
  lesson({
    slug: "evidence-against-the-verdict",
    number: 13,
    moduleSlug: "mindset",
    title: "Evidence against the verdict",
    opening: "A belief that never meets a fact will keep running the calendar.",
    pillar: "Self-belief",
    takeaway:
      "Limiting beliefs survive because they are protected from ordinary proof. One piece of recent evidence will not dissolve a lifetime verdict, but it is enough to stop treating the verdict as settled. The Academy asks for evidence, not affirmation.",
    practice: "Collect proof the way an honest friend would.",
    exercise:
      "Write the verdict (“I am too late,” “I am not a starter,” “I am only useful inside that company”). Under it, list three facts from this year that complicate it.",
    action: "Show the list to one person and ask them to add a fourth fact you left out.",
  }),
  lesson({
    slug: "borrowed-doubt",
    number: 14,
    moduleSlug: "mindset",
    title: "Borrowed doubt",
    opening: "Some of the doubt you are carrying was issued by someone else’s fear.",
    pillar: "Self-belief",
    takeaway:
      "A parent, a boss, a market, or a peer group can hand you a caution that made sense for them. If you never separate their risk from yours, you will decline opportunities that were never theirs to judge. Courtesy is not the same as agreement.",
    practice: "Ask whose voice is in the warning.",
    exercise:
      "Write a decision you are delaying. Beside it, write whose disappointment or fear you are trying not to trigger.",
    action: "Have a direct conversation with that person, or write the boundary you will keep if the conversation is not safe.",
  }),
  lesson({
    slug: "a-belief-you-can-test",
    number: 15,
    moduleSlug: "mindset",
    title: "A belief you can test this week",
    opening: "A belief you cannot test is a story. A belief you can test is a hypothesis.",
    pillar: "Self-belief",
    takeaway:
      "“I could never do that” is too large to work with. “I cannot get a meeting with one person who does this work” is a test. The next chapter gets clearer when a belief is small enough to be wrong by Friday.",
    practice: "Shrink the claim until a week can answer it.",
    exercise:
      "Take one “I can’t” and rewrite it as a test with a date, a person, and a visible result.",
    action: "Run the test. Record what happened, including a result you did not expect.",
  }),
  lesson({
    slug: "the-decision-already-made",
    number: 16,
    moduleSlug: "courage",
    title: "The decision you already made",
    opening: "Many people are not undecided. They are undecided in public.",
    pillar: "Courage",
    takeaway:
      "There is a difference between not knowing and not saying. If you already know the chapter is over, more research is a way to avoid the cost of acting. Courage here is alignment: let the private decision become a sentence someone else can hear.",
    practice: "Stop gathering facts that will not change the decision.",
    exercise:
      "Write “I have already decided to…” and finish it. If you cannot, write the one fact that would actually change your mind.",
    action: "If the decision is real, tell one person this week. If it is not, name the missing fact and go get only that.",
  }),
  lesson({
    slug: "say-it-to-one-person",
    number: 17,
    moduleSlug: "courage",
    title: "Say it to one person",
    opening: "A plan that lives only in your head can be revised forever.",
    pillar: "Courage",
    takeaway:
      "Speaking a next step to one specific person changes its status. You are no longer browsing. Choose someone who will remember what you said, not someone who will decorate it. The point is a witness, not an audience.",
    practice: "One person. One sentence. One date.",
    exercise:
      "Write the sentence you will say, the name of the person, and the day you will say it.",
    action: "Say it. Afterward, write what you committed to in their hearing.",
  }),
  lesson({
    slug: "the-conversation-on-the-list",
    number: 18,
    moduleSlug: "courage",
    title: "The conversation on the list",
    opening: "The next chapter is often waiting inside a conversation you have already named.",
    pillar: "Courage",
    takeaway:
      "People keep a mental list: the mentor, the partner, the adult child, the old colleague, the physician. The list is not the work. The conversation is. Avoiding it keeps the current chapter in place, even when you have already outgrown it.",
    practice: "Schedule it the way you schedule a meeting that pays.",
    exercise:
      "Name the conversation. Write the first two sentences, so you do not spend the opening apologizing for having it.",
    action: "Send the invitation today, with a time attached.",
  }),
  lesson({
    slug: "put-a-date-on-it",
    number: 19,
    moduleSlug: "courage",
    title: "Put a date on it",
    opening: "“Soon” is how a serious intention stays harmless.",
    pillar: "Courage",
    takeaway:
      "A decision without a date is a preference. Dates create contact with reality: a resignation window, a first client conversation, a class that starts, a move, a manuscript page. The date can move. It cannot stay imaginary.",
    practice: "Choose a date you could explain to a skeptical friend.",
    exercise:
      "Put one next-chapter action on a calendar date in the next thirty days. Write what “done” looks like that day.",
    action: "Protect the date. Move something less important if you have to.",
  }),
  lesson({
    slug: "fear-is-not-a-veto",
    number: 20,
    moduleSlug: "courage",
    title: "Fear is information, not a veto",
    opening: "Fear can tell you the size of a step. It should not cast the only vote.",
    pillar: "Courage",
    takeaway:
      "At this stage of life, fear is often competence remembering old stakes. Listen for the practical warning inside it: money, health, a relationship, a reputation. Then decide the size of the step that respects the warning without obeying the veto.",
    practice: "Translate fear into a constraint, then design inside it.",
    exercise:
      "Write what you are afraid will happen. Under it, write the smallest version of the move that would still count and would not blow up that risk.",
    action: "Do the small version this week. Record what the fear predicted and what actually happened.",
  }),
  lesson({
    slug: "one-hour-for-the-next",
    number: 21,
    moduleSlug: "mastery",
    title: "One hour that belongs to the next chapter",
    opening: "A new life does not begin with a new personality. It begins with an hour.",
    pillar: "Personal mastery",
    takeaway:
      "If the next chapter has no time on the calendar, it is a wish kept by the current chapter. One protected hour a week will not finish the work. It will prove the work is real. Mastery is the hour kept when the week gets loud.",
    practice: "Same hour, same place, before the week spends it.",
    exercise:
      "Choose a weekly hour and write what that hour is for in one line. Put it on the calendar as a meeting with a name.",
    action: "Keep the hour once this week. At the end, write what you produced, even if it is rough.",
  }),
  lesson({
    slug: "the-ordinary-tuesday",
    number: 22,
    moduleSlug: "mastery",
    title: "The ordinary Tuesday",
    opening: "Chapters change on ordinary days, or they do not change.",
    pillar: "Personal mastery",
    takeaway:
      "People wait for a summit, a Monday, a new year. The pattern that builds a next chapter is a Tuesday practice: small, repeatable, and slightly boring. If it only happens when you feel inspired, the old life will outlast the mood.",
    practice: "Design for a tired day, not a heroic one.",
    exercise:
      "Define a fifteen-minute version of your next-chapter work that you can do on a bad day.",
    action: "Do the fifteen-minute version on the next ordinary weekday, and note the time you started.",
  }),
  lesson({
    slug: "a-finish-line-you-can-see",
    number: 23,
    moduleSlug: "mastery",
    title: "A finish line you can see",
    opening: "Unfinished work trains you to distrust your own starts.",
    pillar: "Personal mastery",
    takeaway:
      "A long career full of other people’s deadlines can leave your own projects open forever. Finish lines restore self-trust. Make the line close enough to reach: one page, one call, one offer sent, one drawer cleared. Then stop and count it.",
    practice: "Finish something smaller than your ambition.",
    exercise:
      "Pick one open loop related to your next chapter. Define done so a stranger could tell whether you finished.",
    action: "Close that loop within seven days and write the date you closed it.",
  }),
  lesson({
    slug: "subtract-one-drain",
    number: 24,
    moduleSlug: "mastery",
    title: "Subtract one drain",
    opening: "Addition is the easy promise. Subtraction is the actual plan.",
    pillar: "Personal mastery",
    takeaway:
      "A next chapter fails when it is stacked on an unchanged load. You do not need a new system as much as you need one drain removed: a meeting, a commitment, a scroll, a yes you repeat out of habit. The hour you recover is the raw material.",
    practice: "Remove one thing before you add the noble new thing.",
    exercise:
      "List five repeating drains. Circle the one you can stop without harming someone who depends on you.",
    action: "Stop it for seven days. Write what you did with the time it returned.",
  }),
  lesson({
    slug: "a-score-only-you-can-see",
    number: 25,
    moduleSlug: "mastery",
    title: "A score only you can see",
    opening: "What you count is what you will keep doing when no one is clapping.",
    pillar: "Personal mastery",
    takeaway:
      "Public metrics belong to the old game: title, headcount, revenue, likes. A next chapter needs a private score tied to the behavior that builds it. One number, reviewed weekly, will tell you the truth faster than a mood.",
    practice: "Count a behavior, not a feeling.",
    exercise:
      "Choose one number you will track for the next four weeks: hours, pages, conversations, sessions, dollars saved, people helped.",
    action: "Record this week’s number tonight, and decide the number you want next week.",
  }),
  lesson({
    slug: "write-the-runway",
    number: 26,
    moduleSlug: "time",
    title: "Write the runway",
    opening: "Time and money decide which risks are brave and which are reckless.",
    pillar: "Time stewardship",
    takeaway:
      "Runway is how long the household can last if the main income stops. People avoid the number because it ends the fantasy in both directions: some cannot leap, and some have more room than their fear admits. Either result is useful. Guessing is not.",
    practice: "Calculate it with the person who shares the bills, if there is one.",
    exercise:
      "Estimate monthly essential costs and liquid reserves. Divide. Write the number of months in plain digits.",
    action: "Put the runway number where your next decision will have to face it.",
  }),
  lesson({
    slug: "the-year-you-do-not-get-back",
    number: 27,
    moduleSlug: "time",
    title: "The year you do not get back",
    opening: "Another year of waiting is not a neutral choice.",
    pillar: "Time stewardship",
    takeaway:
      "After fifty, a year is a large fraction of the healthy, useful time in front of you. Spending it on a chapter you have already recognized as finished has a cost, even if the paycheck continues. Seeing that cost is not panic. It is stewardship.",
    practice: "Price the wait in years, not in vibes.",
    exercise:
      "Write what one more year of the status quo will cost in health, relationships, skill, or courage. Be specific.",
    action: "Choose one cost you are unwilling to pay for another year, and name the move that avoids it.",
  }),
  lesson({
    slug: "hours-you-actually-control",
    number: 28,
    moduleSlug: "time",
    title: "Hours you actually control",
    opening: "A calendar full of obligations is not the same as a life with no time.",
    pillar: "Time stewardship",
    takeaway:
      "Most people overestimate the hours a new chapter will require and underestimate the hours they already give away. Controlled hours are the ones that are not sleep, commute, or required work. That number tells you which next chapters are even eligible.",
    practice: "Count a normal week, not your best week.",
    exercise:
      "Block out a typical week. Add up the hours that are truly yours. Write the number.",
    action: "Assign two of those hours to the next chapter and leave them assigned.",
  }),
  lesson({
    slug: "the-cost-of-one-more-wait",
    number: 29,
    moduleSlug: "time",
    title: "The cost of one more wait",
    opening: "Waiting feels free because the invoice arrives later.",
    pillar: "Time stewardship",
    takeaway:
      "“When things calm down” is a story the calendar rarely confirms. Each delay has a price: a relationship that cools, a skill that dulls, a body that has less margin, an opportunity that stops being offered. Name the price or you will keep paying it.",
    practice: "Write the cost next to the delay.",
    exercise:
      "List three things you are waiting to begin. Next to each, write what gets worse if you wait six more months.",
    action: "Start the item with the steepest cost. Do the first visible step within forty-eight hours.",
  }),
  lesson({
    slug: "a-calendar-that-tells-the-truth",
    number: 30,
    moduleSlug: "time",
    title: "A calendar that tells the truth",
    opening: "If the next chapter is not on the calendar, it is not yet a plan.",
    pillar: "Time stewardship",
    takeaway:
      "Values that never become appointments are slogans. A truthful calendar shows what you are actually building: the old obligations, the recovery, and the new work. Looking at it should feel slightly uncomfortable and much clearer.",
    practice: "Color the next chapter so you can see its share of the week.",
    exercise:
      "Look at the next fourteen days. Mark every block that serves the next chapter. If you cannot find one, create one.",
    action: "Before Sunday night, the coming week should show at least two blocks with the next chapter’s name on them.",
  }),
  lesson({
    slug: "the-ground-a-setback-cleared",
    number: 31,
    moduleSlug: "resilience",
    title: "The ground a setback cleared",
    opening: "Some endings remove a life you would not have had the nerve to leave.",
    pillar: "Resilience",
    takeaway:
      "A firing, an illness, a lost contract, or a closed door is not automatically a gift. It is a fact that clears certain options and reveals others. The work is to say what the setback made impossible, and what it made available, without pretending you wanted it.",
    practice: "Mourn the loss and inventory the clearing. Do both.",
    exercise:
      "Name one setback that still stings. Write two columns: what it took, and what it made possible that the old arrangement blocked.",
    action: "Take one step into the column of what it made possible.",
  }),
  lesson({
    slug: "who-answers",
    number: 32,
    moduleSlug: "resilience",
    title: "Who answers when the plan breaks",
    opening: "Resilience is partly a list of people who pick up.",
    pillar: "Resilience",
    takeaway:
      "A next chapter will break at least once. The people who answer then are assets, in the plain sense of the word. If you cannot name them, the plan is more fragile than it looks. Relationships are part of the strategy, not a reward after the strategy works.",
    practice: "Make the list before you need it.",
    exercise:
      "Write five names you could call with an honest problem. Note the last time you actually called each of them.",
    action: "Contact one person on the list this week with something true, before you need a rescue.",
  }),
  lesson({
    slug: "rest-that-is-not-retreat",
    number: 33,
    moduleSlug: "resilience",
    title: "Rest that is not retreat",
    opening: "Quitting the work and recovering from the work are not the same decision.",
    pillar: "Resilience",
    takeaway:
      "People in a long second half often confuse exhaustion with a verdict on the dream. Rest restores the person who can still choose. Retreat abandons the choice so you do not have to feel the fatigue. A defined rest has an end. A retreat does not.",
    practice: "Schedule the rest. Give it an end date.",
    exercise:
      "If you are tired, write a rest of a specific length: an evening, two days, one week off the decision. Write the date you will pick the work back up.",
    action: "Take the rest you defined, and on the return date do the next small step.",
  }),
  lesson({
    slug: "retell-it-without-shrinking",
    number: 34,
    moduleSlug: "resilience",
    title: "Retell it without shrinking",
    opening: "The way you tell the setback becomes the way you enter the next room.",
    pillar: "Resilience",
    takeaway:
      "A story that ends in shame will make you hide the very experience someone else could use. A story that pretends the pain was nothing will make you reckless. The useful telling includes what happened, what you did next, and what you will not repeat.",
    practice: "Three beats: what happened, what you did, what you keep.",
    exercise:
      "Write the setback in half a page using those three beats. Read it aloud once.",
    action: "Tell that version to one person who is earlier on the road than you are.",
  }),
  lesson({
    slug: "start-before-you-feel-ready",
    number: 35,
    moduleSlug: "resilience",
    title: "Start before you feel ready",
    opening: "Readiness is often the feeling that arrives after the start, not before it.",
    pillar: "Resilience",
    takeaway:
      "Waiting to feel ready is a way to protect an identity that has already done hard things. The next chapter will feel early. That feeling is not evidence you are unqualified. It is evidence the work is new. Start at a size that lets you learn in public without betting the household.",
    practice: "Ready enough is a plan, a date, and a floor under the risk.",
    exercise:
      "Write the version of the start you could do while still feeling unready. Include the risk you will not take yet.",
    action: "Begin that version within seven days.",
  }),
  lesson({
    slug: "one-sentence-next",
    number: 36,
    moduleSlug: "vision",
    title: "A next you can say in one sentence",
    opening: "If you cannot say it, you will not recognize it when it arrives.",
    pillar: "Vision",
    takeaway:
      "“Something more meaningful” will not help you sort an offer. A sentence will: who it is for, what you do, and what changes because you did it. You can revise the sentence. You cannot navigate without one.",
    practice: "Who, what, and the difference it makes.",
    exercise:
      "Draft one sentence: “I help ___ to ___, so that ___.” Throw out any draft that could describe anyone.",
    action: "Say the sentence to one person and ask what they think you actually do. Adjust it once.",
  }),
  lesson({
    slug: "not-a-job-posting",
    number: 37,
    moduleSlug: "vision",
    title: "A next that is not a job posting",
    opening: "The next chapter may not arrive wearing a title you already know.",
    pillar: "Vision",
    takeaway:
      "People scan listings for a replica of the last role, then call the search empty. A next can be a practice, a class you teach, a company you advise, a craft you sell, care you give, or a standard you hand to someone younger. Recognition starts when you stop requiring the old costume.",
    practice: "List forms, not just employers.",
    exercise:
      "Write four possible forms for your next: employment, independent work, teaching, and a contribution that may not pay at first. Put one concrete example under each.",
    action: "Have one conversation this week about the form you have been refusing to consider.",
  }),
  lesson({
    slug: "someone-who-lives-a-piece",
    number: 38,
    moduleSlug: "vision",
    title: "Someone who already lives a piece of it",
    opening: "You do not need a perfect model. You need a person one step ahead.",
    pillar: "Vision",
    takeaway:
      "A visible life beats a vague vision. Find someone who is already doing a piece of what you mean, close enough that you could ask how the Tuesday works. Their life will correct your fantasy faster than another book.",
    practice: "Ask about the ordinary week, not the highlight.",
    exercise:
      "Name two people whose work resembles your sentence. Write the question you most need answered about their actual week.",
    action: "Request twenty minutes with one of them, and ask that question.",
  }),
  lesson({
    slug: "prototype-before-the-bet",
    number: 39,
    moduleSlug: "vision",
    title: "Prototype before you bet the household",
    opening: "A test is not a lack of faith. It is respect for the people who depend on you.",
    pillar: "Vision",
    takeaway:
      "The bold version of a next chapter and the prudent version can be the same project at different sizes. A prototype — one client, one class, one month, one offer — teaches you whether the work fits before the mortgage has to believe in it.",
    practice: "Define the smallest experiment that would teach you something true.",
    exercise:
      "Write the prototype: what you will offer, to whom, for how long, and what result would count as a yes.",
    action: "Launch the prototype or send the offer before the month ends.",
  }),
  lesson({
    slug: "a-thirty-day-direction",
    number: 40,
    moduleSlug: "vision",
    title: "A direction you can check in thirty days",
    opening: "Vision becomes useful when it has a review date.",
    pillar: "Vision",
    takeaway:
      "A direction is not a lifetime vow. It is a way of walking that you can inspect. Thirty days is long enough to gather evidence and short enough to correct. At the review, you keep, adjust, or stop. You do not drift.",
    practice: "Write the evidence you will look for, before the month flatters you.",
    exercise:
      "Set a thirty-day direction in one line. Under it, write three signs that would tell you it is working and two that would tell you to change course.",
    action: "Put the review on the calendar now, and keep the criteria where you cannot edit them after the fact.",
  }),
  lesson({
    slug: "giving-people-can-join",
    number: 41,
    moduleSlug: "leadership",
    title: "Giving people can join",
    opening: "Tony Robbins describes giving privately, then drawing other people into it.",
    pillar: "Contribution",
    clip: {
      youtubeId: "BwFOwyoH-3g",
      start: 991,
      end: 1136,
      speaker: "Tony Robbins",
      source: "On turning a private act of giving into a practice others join",
      sourceUrl: "https://www.youtube.com/watch?v=BwFOwyoH-3g&t=991s",
    },
    takeaway:
      "Giving becomes easier to sustain when it starts with a specific person and a practical action. Once you understand what helps, you can repeat it and invite others to participate.",
    practice: "Start with one person and one practical act. Then widen the circle.",
    exercise:
      "Name a kind of help you have given quietly. Write how one other person could take part without a program or a brand.",
    action: "Choose one person who could benefit from something you’ve learned. Offer a specific hour, introduction, or resource this week.",
  }),
  lesson({
    slug: "the-standard-you-hand-on",
    number: 42,
    moduleSlug: "leadership",
    title: "The standard you hand on",
    opening: "Leadership at this stage is often a standard, passed to someone who will still be here.",
    pillar: "Contribution",
    takeaway:
      "You have standards you learned the hard way: how to treat a customer, how to tell the truth in a number, how to prepare, how to stay. If those standards retire with you, the career was smaller than it looked. Handing one on is a next chapter in itself.",
    practice: "Pick one standard and one person.",
    exercise:
      "Write the standard in plain language, the way you would want it practiced when you are not in the room.",
    action: "Teach it to one person this week, and ask them to use it on a real piece of work.",
  }),
  lesson({
    slug: "one-person-who-needs-it",
    number: 43,
    moduleSlug: "leadership",
    title: "One person who needs what you know",
    opening: "Influence begins when your knowledge meets a person who is stuck where you once were.",
    pillar: "Contribution",
    takeaway:
      "You do not need a platform to lead. You need proximity to one person who is earlier in a problem you have already solved. The offer has to be specific. “Let me know if I can help” is not an offer. An hour, an introduction, or a review of their work is.",
    practice: "Specific person. Specific help. Specific time.",
    exercise:
      "Name the person and the exact help. Write the message you will send, including a time you are actually free.",
    action: "Send that message today, with a time you can actually keep.",
  }),
  lesson({
    slug: "influence-without-the-title",
    number: 44,
    moduleSlug: "leadership",
    title: "Influence without the old title",
    opening: "When the title goes, the people who still call you are telling you what your influence really was.",
    pillar: "Contribution",
    takeaway:
      "Positional power expires. Earned trust does not, if you keep showing up as a person rather than as a former office. The next chapter of leadership is often quieter: advice asked for, a standard remembered, a door opened without a signature block.",
    practice: "Be useful where you no longer outrank anyone.",
    exercise:
      "Write two places you could contribute this month with no title required: a board you would actually attend, a class, a founder, a neighbor, a congregation, a trade.",
    action: "Make one unpaid or modestly paid contribution in the next two weeks and write what changed for the other person.",
  }),
  lesson({
    slug: "the-room-you-can-help",
    number: 45,
    moduleSlug: "leadership",
    title: "The room you can actually help",
    opening: "Not every room needs your past. One room needs it badly.",
    pillar: "Contribution",
    takeaway:
      "A common late-career mistake is chasing the most impressive room. The useful room is the one where your particular scars and skills change an outcome. Recognition means seeing that room even when it is smaller than the one you left.",
    practice: "Choose impact over resemblance to the old status.",
    exercise:
      "List three rooms available to you in the next quarter. Rank them by how much your experience would change the result, not by prestige.",
    action: "Enter the top-ranked room: ask for the seat, the class, the client, or the volunteer role.",
  }),
  lesson({
    slug: "the-first-visible-act",
    number: 46,
    moduleSlug: "legacy",
    title: "The first visible act",
    opening: "Activation is a thing someone else could notice.",
    pillar: "Legacy",
    takeaway:
      "Private reflection has done its job by this point in the Academy. The next chapter becomes real when it leaves a trace: a page sent, a conversation held, an offer made, a prototype in someone’s hands. If it cannot be seen, it has not started.",
    practice: "Visible to one other person is enough.",
    exercise:
      "Write the act. It should be completable in seven days and observable by someone who is not you.",
    action: "Do it, then write the date and the name of the person who saw it.",
  }),
  lesson({
    slug: "a-promise-with-a-witness",
    number: 47,
    moduleSlug: "legacy",
    title: "A promise with a witness",
    opening: "A promise you only make to yourself is easy to renegotiate at midnight.",
    pillar: "Legacy",
    takeaway:
      "Witnesses are not audiences. A witness is someone who will ask, on a date you both know, whether you did the thing. Choose a person who cares about your life more than they care about being impressed.",
    practice: "Promise a result, a date, and a check-in.",
    exercise:
      "Write the promise in one sentence. Include the date. Name the witness.",
    action: "Send the promise to the witness and put the check-in on both calendars.",
  }),
  lesson({
    slug: "leave-something-in-motion",
    number: 48,
    moduleSlug: "legacy",
    title: "Leave something in motion",
    opening: "A legacy is not a summary of the past. It is something that keeps moving when you step back.",
    pillar: "Legacy",
    takeaway:
      "What lasts is rarely the speech about what you meant. It is a person you trained, a practice you wrote down, a gift that continues, a standard a team still uses. The question is what will still be happening in a year if you are not pushing it every day.",
    practice: "Design one thing that can run without your daily presence.",
    exercise:
      "Name that thing. Write the next action that makes it less dependent on you: a document, a deputy, a recording, a gift, a process.",
    action: "Complete that action this week.",
  }),
  lesson({
    slug: "take-the-inventory-again",
    number: 49,
    moduleSlug: "legacy",
    title: "Take the inventory again",
    opening: "You are not where you were at lesson one, even if the job has not changed.",
    pillar: "Legacy",
    takeaway:
      "The four columns — income, runway, assets, time — should be read again after the work of the Academy. Some numbers will be the same. Your reading of them should not be. Recognition is the ability to see the same facts and make a cleaner decision.",
    practice: "Compare the two inventories. Do not overwrite the first.",
    exercise:
      "Redo the four columns. Beside each, note what you see now that you did not write down in lesson one.",
    action: "Write the decision the new inventory supports, in one sentence.",
  }),
  lesson({
    slug: "the-next-thirty-days",
    number: 50,
    moduleSlug: "legacy",
    title: "The next thirty days",
    opening: "The Academy ends in a month you can actually live, not in a feeling.",
    pillar: "Legacy",
    takeaway:
      "Fifty lessons are a foundation, not a finished life. The measure is the next thirty days: what you will do, what you will stop, who will see it, and how you will know. You did not come this far to only come this far. Activate the next.",
    practice: "Four lines: do, stop, witness, evidence.",
    exercise:
      "Write a thirty-day plan in those four lines. Keep each line short enough to remember without the page.",
    action: "Begin day one tomorrow morning, and put the thirty-day review on the calendar tonight.",
  }),
];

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
  const item = getLesson(lessonSlug);
  if (!item) return null;
  return getModule(item.moduleSlug);
}

export function adjacentLessons(slug: string) {
  const index = lessons.findIndex((item) => item.slug === slug);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: lessons[index - 1] ?? null,
    next: lessons[index + 1] ?? null,
  };
}
