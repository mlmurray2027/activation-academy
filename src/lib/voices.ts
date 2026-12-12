export type SourceVideo = {
  id: string;
  title: string;
  channel: string;
};

export type Voice = {
  key: string;
  name: string;
  role: string;
  theme: string;
  videos: SourceVideo[];
};

const video = (id: string, title: string, channel: string): SourceVideo => ({ id, title, channel });

export const voices: Voice[] = [
  {
    key: "nightingale",
    name: "Earl Nightingale",
    role: "radio broadcaster and author of The Strangest Secret",
    theme: "that people move toward what they think about most",
    videos: [video("PeW_DMV_3Wg", "The Strangest Secret (1956 recording)", "The Entheos Initiative")],
  },
  {
    key: "rohn",
    name: "Jim Rohn",
    role: "entrepreneur and personal development speaker",
    theme: "working on yourself harder than on your job, and learning the seasons of a life",
    videos: [
      video("jRS84AI2hVs", "5 Steps to Go From Average To Fortune", "Jim Rohn Real Seminars"),
      video("bnhf_YU3xZM", "Jim Rohn seminar: reinvent your future", "Jim Rohn Real Seminars"),
      video("3gMDpKMWB8A", "Jim Rohn seminar: rebuild yourself", "Jim Rohn Real Seminars"),
    ],
  },
  {
    key: "tracy",
    name: "Brian Tracy",
    role: "author and speaker on goals, selling, and time",
    theme: "clear goals, the hardest task first, and a plain daily plan",
    videos: [
      video("FKOMTZ7PPLg", "Eat That Frog and the ABCDE Method", "Brian Tracy"),
      video("iDV1sSoL0_I", "Eat That Frog: top takeaways", "Brian Tracy"),
    ],
  },
  {
    key: "peale",
    name: "Norman Vincent Peale",
    role: "minister and author of The Power of Positive Thinking",
    theme: "faith in yourself and the habit of positive expectation",
    videos: [
      video("uFGZf899fzw", "Positive Thinking Works Wonders (1987, Crystal Cathedral)", "Greg Griffin"),
      video("kj4nG8p53vA", "How to Be Really Happy", "The Power is Within You"),
    ],
  },
  {
    key: "carnegie",
    name: "Dale Carnegie",
    role: "author of How to Win Friends and Influence People",
    theme: "taking a real interest in other people before asking for anything",
    videos: [video("hlNpveEIFps", "Dale Carnegie: A Man of Influence (A&E Biography)", "Judy Lin")],
  },
  {
    key: "magic",
    name: "Magic Johnson",
    role: "Hall of Fame player and chairman of Magic Johnson Enterprises",
    theme: "teamwork, leadership, and building businesses where others do not invest",
    videos: [
      video("ad9UqapGC7o", "Basketball Hall of Fame enshrinement speech", "OfficialHoophall"),
      video("-Ce6F64jDaY", "How to be a leader (We Day)", "WE Movement"),
      video("XXvmHhZwz5A", "Conversation at the Economic Club of Chicago", "The Economic Club of Chicago"),
    ],
  },
  {
    key: "kobe",
    name: "Kobe Bryant",
    role: "five-time NBA champion",
    theme: "preparation, obsession with the craft, and what it costs to stay sharp",
    videos: [video("NjqYkhg9bdQ", "Jersey retirement ceremony", "Los Angeles Lakers")],
  },
  {
    key: "oprah",
    name: "Oprah Winfrey",
    role: "media executive and philanthropist",
    theme: "calling, purpose, and what a setback can teach",
    videos: [video("GMWFieBGR7c", "Harvard commencement address, 2013", "Harvard University")],
  },
  {
    key: "gates",
    name: "Bill Gates",
    role: "Microsoft co-founder and philanthropist",
    theme: "measurement, feedback, and solving a problem with evidence",
    videos: [
      video("81Ub0SMxZQo", "Teachers need real feedback", "TED"),
      video("JaF-fq2Zn7I", "Innovating to zero", "TED"),
    ],
  },
  {
    key: "gladwell",
    name: "Malcolm Gladwell",
    role: "author of The Tipping Point and Outliers",
    theme: "how overlooked groups and small differences change large outcomes",
    videos: [
      video("iIiAAhUeR6Y", "Choice, happiness and spaghetti sauce", "TED"),
      video("RmXrwKydM9k", "The Tipping Point I got wrong", "TED"),
    ],
  },
  {
    key: "maxwell",
    name: "John C. Maxwell",
    role: "leadership author and speaker",
    theme: "influence, and the work of developing other leaders",
    videos: [
      video("jv-ganmvunY", "Principles of effective leadership", "Maxwell Leadership"),
      video("sHNDQ9HW1eA", "Minute with Maxwell: challenge yourself", "Maxwell Leadership"),
    ],
  },
  {
    key: "evans",
    name: "Jimmy Evans",
    role: "pastor and founder of Marriage Today",
    theme: "honest communication and commitment in the closest relationships",
    videos: [
      video("8rg9O1K3MbM", "How to end generational dysfunction", "XO Marriage"),
      video("Vr5jBpT1uak", "4 keys to lasting romance", "XO Marriage"),
    ],
  },
  {
    key: "bismark",
    name: "Tudor Bismark",
    role: "bishop and teacher",
    theme: "need, supply, and building systems that outlast a moment",
    videos: [
      video("B17ujSQVrFE", "The power of need and the force of supply", "World Harvest Church Online Campus"),
      video("NPmz_HieWcI", "Systems to live again", "Tudor Bismark"),
    ],
  },
  {
    key: "munroe",
    name: "Myles Munroe",
    role: "author and leadership teacher",
    theme: "purpose, and the potential most people carry unused",
    videos: [
      video("gTgcGlnK1kk", "How to know the purpose of your life", "Munroe Global"),
      video("4E8HZZzSOVo", "Find your true purpose", "Munroe Global"),
    ],
  },
  {
    key: "franklin",
    name: "Jentezen Franklin",
    role: "pastor and author",
    theme: "excellence, faithfulness, and what a person does with 24 hours",
    videos: [
      video("eBpaVxaBz4M", "Unleashing the power of 24 hours", "Jentezen Franklin"),
      video("cEL68ifgnQU", "Called to excellence", "Jentezen Franklin"),
    ],
  },
  {
    key: "osteen",
    name: "Joel Osteen",
    role: "pastor and author",
    theme: "hope, patience, and positive expectation",
    videos: [
      video("9Qr2EfQZ3dE", "Trust while you're waiting", "Joel Osteen"),
      video("dIFrpD8NGvo", "The strength of silence", "Joel Osteen"),
    ],
  },
  {
    key: "harvey",
    name: "Steve Harvey",
    role: "comedian, host, and author",
    theme: "jumping with the gift you already have, before the parachute opens",
    videos: [video("8uPDyzeA1_w", "Every Successful Person Must Jump", "The Official Steve Harvey")],
  },
];

export function getVoice(key: string) {
  const voice = voices.find((item) => item.key === key);
  if (!voice) throw new Error(`Unknown voice: ${key}`);
  return voice;
}
