export type Clip = {
  youtubeId: string;
  /** Seconds from the start of the source video. */
  start: number;
  /** Unload the player at this second and replace it with black. */
  end: number;
  speaker: string;
  source: string;
  sourceUrl: string;
};

/** The speaker a lesson is built around, and the talk to open while the excerpt is still being cut. */
export type Featured = {
  name: string;
  role: string;
  youtubeId: string;
  source: string;
  sourceUrl: string;
};

export type Lesson = {
  slug: string;
  number: number;
  title: string;
  moduleSlug: string;
  /** The first line a viewer needs before the story starts. */
  opening: string;
  clip?: Clip;
  featured?: Featured;
  pillar: string;
  takeaway: string;
  practice: string;
  exercise: string;
  /** The sentence the participant writes and keeps. */
  action: string;
};

export type Level = {
  number: number;
  slug: string;
  title: string;
  focus: string;
};

export type Module = {
  number: number;
  slug: string;
  title: string;
  promise: string;
  levelSlug?: string;
};

export type ProgressState = {
  commitments: Record<string, string>;
  completed: string[];
};
