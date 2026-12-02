export type MasteryLesson = { title: string; action: string };

export type Pillar = {
  number: number;
  title: string;
  promise: string;
  lessons: MasteryLesson[];
};

export type MasteryLevel = {
  number: number;
  title: string;
  focus: string;
  pillars: Pillar[];
};

const p = (
  number: number,
  title: string,
  promise: string,
  lessons: [string, string][],
): Pillar => ({
  number,
  title,
  promise,
  lessons: lessons.map(([lessonTitle, action]) => ({ title: lessonTitle, action })),
});

export const masteryLevels: MasteryLevel[] = [
  {
    number: 1,
    title: "Master Yourself",
    focus: "The organization you build is limited by the person who builds it.",
    pillars: [
      p(1, "Vision and Purpose", "Know what the organization is for before you ask anyone to join it.", [
        ["Write the reason in one sentence", "Write your why in one sentence a stranger could repeat."],
        ["Name the people it serves", "List three people your work will help and what changes for them."],
        ["Picture year three", "Describe a Tuesday in year three in six concrete lines."],
        ["Separate purpose from income", "Write what you would still build if the first year paid nothing."],
        ["Say it out loud", "Say your purpose to one person and note where you hesitate."],
      ]),
      p(2, "Entrepreneurial Mindset", "Treat uncertainty as the working condition, not the warning.", [
        ["Own the outcome", "Pick one result you have blamed on conditions and name your part in it."],
        ["Small bets, fast", "Design one experiment that costs less than a week and tells you something."],
        ["Reading rejection", "Write what the last rejection told you about the offer, not about you."],
        ["Resourcefulness over resources", "List five things you already have and use one before asking for more."],
        ["Comfort with being new", "Do one thing this week where you are visibly a beginner."],
      ]),
      p(3, "Emotional Intelligence", "Notice what you feel before it decides for you.", [
        ["Name the feeling", "Three times today, write the feeling in one word before you respond."],
        ["The pause", "Delay one reply by an hour and compare it to what you would have sent."],
        ["Reading the room", "In your next conversation, note what the other person did not say."],
        ["Receiving feedback", "Ask one person for a specific correction and answer only with thanks."],
        ["Repair", "Apologize for one thing in one sentence, without an explanation attached."],
      ]),
      p(4, "Discipline and Consistency", "Do the ordinary work on the days it is ordinary.", [
        ["The daily minimum", "Define the smallest version of your key habit and do it every day this week."],
        ["Environment over willpower", "Change one thing in your space that makes the right action easier."],
        ["Tracking without drama", "Keep a one-line daily log for seven days."],
        ["After a miss", "Write the rule for what you do the day after you skip."],
        ["Finish what you start", "Pick one open project and set the date it is finished."],
      ]),
      p(5, "Time Stewardship", "Spend the scarce hours on the work only you can do.", [
        ["Audit the week", "Log your hours for two days and circle the one that surprised you."],
        ["The first block", "Protect one uninterrupted hour for the work that builds the organization."],
        ["Saying no", "Decline one request this week with a kind, short sentence."],
        ["Energy, not only hours", "Note when you do your best thinking and schedule the hard task there."],
        ["The weekly review", "Block thirty minutes on Friday to look at what moved."],
      ]),
    ],
  },
  {
    number: 2,
    title: "Master the Marketplace",
    focus: "Value reaches people through conversations, and conversations can be learned.",
    pillars: [
      p(6, "Identifying Market Opportunities", "Find the problem people already pay attention to.", [
        ["Listen for the complaint", "Write down three complaints you heard this week and who made them."],
        ["Who has the problem most", "Describe one specific person who has it badly and what it costs them."],
        ["Existing alternatives", "List what people do today instead of buying what you offer."],
        ["Timing", "Write why now, and what would make it too early or too late."],
        ["Test before you build", "Ask five people whether they would act, then count the yeses."],
      ]),
      p(7, "Prospecting and Lead Generation", "Build a steady habit of meeting people.", [
        ["Your first list", "Write fifty names and sort them by how well you know each."],
        ["Warm before cold", "Reach out to five people who already know your name."],
        ["Referrals", "Ask one satisfied person for one introduction, with a specific description."],
        ["A weekly number", "Set a number of new conversations per week and report it to a person."],
        ["Follow up", "Send three follow-ups to conversations that stalled."],
      ]),
      p(8, "Communication and Storytelling", "Make the point easy to remember and hard to misread.", [
        ["One idea per message", "Rewrite one message so it carries a single idea."],
        ["The story that proves it", "Write a two-minute true story that shows your offer working."],
        ["Plain words", "Replace three pieces of jargon in your pitch with everyday words."],
        ["Asking questions", "Go into your next talk with four questions and no pitch."],
        ["Written follow through", "Send a short thank-you note after a conversation within a day."],
      ]),
      p(9, "Presentation and Persuasion", "Help people decide without pushing them.", [
        ["Open with their problem", "Start your next presentation with the other person's problem, not your product."],
        ["Three points", "Cut your presentation to three points and say why each matters."],
        ["Handling doubt", "List the three objections you hear most and write an honest answer to each."],
        ["The call to action", "End with one specific next step and a date."],
        ["Practice out loud", "Run your presentation to a mirror or a friend and cut what drags."],
      ]),
      p(10, "Negotiation and Closing", "Ask for the decision, then listen.", [
        ["Know your floor", "Write the lowest acceptable terms before the conversation."],
        ["Ask directly", "Ask for a decision in one sentence this week."],
        ["Silence", "After you ask, wait through a full ten seconds before speaking."],
        ["When the answer is no", "Ask what would have to change and write it down."],
        ["Keep the relationship", "Follow up with a no-pressure note to someone who declined."],
      ]),
    ],
  },
  {
    number: 3,
    title: "Master Multiplication",
    focus: "A result stays small until other people can reproduce it.",
    pillars: [
      p(11, "Recruiting Talent", "Invite the right people, not just available people.", [
        ["The profile", "Write five traits of the person who thrives in your organization."],
        ["Where they already are", "Name three places or groups where those people spend time."],
        ["The invitation", "Write a short honest invitation and send it to one person."],
        ["Selecting both ways", "Write the questions you will ask, and the ones you hope they ask you."],
        ["Keeping a pipeline", "Keep a list of five people you are talking with at any time."],
      ]),
      p(12, "Effective Onboarding", "Make the first thirty days clear enough to finish.", [
        ["The first win", "Define one task a new person can finish in their first week."],
        ["A written start", "Put your first-week plan on one page."],
        ["Introductions", "Introduce each new person to two others on day one."],
        ["Check-ins", "Schedule short check-ins on days three, ten, and thirty."],
        ["Ask about the start", "Ask your newest person what was confusing and fix one thing."],
      ]),
      p(13, "Training and Duplication", "Teach in a way that others can teach back.", [
        ["Write the process", "Write the steps of your most important activity in plain order."],
        ["Show, then watch", "Do it once with someone, then watch them do it once."],
        ["Simple enough to copy", "Cut one step that only you can do."],
        ["Teach-back", "Ask a new person to explain the process to you."],
        ["A shared library", "Put your best examples in one place anyone can open."],
      ]),
      p(14, "Delegation and Accountability", "Hand over the result, not only the task.", [
        ["List what only you can do", "Write your tasks and mark those someone else could own."],
        ["A clear outcome", "Hand off one task with a result, a date, and a standard."],
        ["Check, don't hover", "Set one checkpoint and stay out of the work between them."],
        ["Accountability kindly", "Have one direct conversation about a missed commitment."],
        ["Credit publicly", "Name someone's contribution in front of the group."],
      ]),
      p(15, "Developing Independent Leaders", "Build people who build people.", [
        ["Spot the initiative", "Name two people who act before being asked."],
        ["Give them a team", "Give one person responsibility for the results of others."],
        ["Coach, don't rescue", "Answer a request for help with a question, not the answer."],
        ["Stretch assignments", "Offer one person a task slightly beyond what they have done."],
        ["Let them lead you", "Ask a developing leader to run a meeting while you listen."],
      ]),
    ],
  },
  {
    number: 4,
    title: "Master Scale",
    focus: "What works at ten people has to be redesigned for a thousand.",
    pillars: [
      p(16, "Systems and Automation", "Remove repeated effort so people can do human work.", [
        ["Find the repeat", "Write down the task you did more than three times this month."],
        ["Document first", "Write the steps before you try to automate them."],
        ["Choose a tool", "Pick one tool that removes a repeated step and test it for a week."],
        ["Measure the saving", "Compare the time spent before and after."],
        ["Keep the human touch", "List the moments in your process that should stay personal."],
      ]),
      p(17, "Organizational Culture", "Decide what people in this organization do, then do it yourself.", [
        ["Name three values", "Write three values as behaviors someone could watch for."],
        ["Reward the behavior", "Recognize one person this week for living one of them."],
        ["Stories that teach", "Collect one story that shows the culture at its best."],
        ["Address a drift", "Name one thing that has slipped, and say it kindly."],
        ["Culture on the first day", "Add the values to your onboarding page."],
      ]),
      p(18, "Financial Intelligence", "Know what comes in, what goes out, and why.", [
        ["Know your numbers", "Write your monthly income and costs on one page."],
        ["Unit economics", "Calculate what one member or customer costs and returns."],
        ["Cash before growth", "Estimate how many months of costs you can cover with what you hold."],
        ["Spend with purpose", "Mark each cost as growth, maintenance, or waste."],
        ["Review monthly", "Put a monthly money review on the calendar."],
      ]),
      p(19, "Strategic Planning", "Pick a few priorities and say no to the rest.", [
        ["Three priorities", "Choose three goals for the next ninety days and drop the rest."],
        ["Measures that matter", "Attach one number to each goal."],
        ["Risks", "Write the three things most likely to derail the plan."],
        ["Quarterly review", "Schedule a review at day forty-five and day ninety."],
        ["Share the plan", "Show the plan to the people responsible for it."],
      ]),
      p(20, "Succession and Legacy", "Build something that works without you in the room.", [
        ["Who could run this", "Name two people who could run a part of your organization."],
        ["Write the knowledge down", "Document one decision only you know how to make."],
        ["A planned step back", "Take a week away from a task and see what holds."],
        ["Pass on the why", "Tell the story of why it began to someone who will carry it."],
        ["Define legacy", "Write what you want the organization to be known for in ten years."],
      ]),
    ],
  },
];

export const allPillars = masteryLevels.flatMap((level) => level.pillars);
export const masteryLessonCount = allPillars.reduce((sum, pillar) => sum + pillar.lessons.length, 0);
