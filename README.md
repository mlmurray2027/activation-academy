# Activating Your Next

The Activation Academy is the boardroom: two overhead screens, a story, and one recorded action. The other instruments are separate pages.

- `/` Academy entrance
- `/tools` the five instruments, each able to stand alone
- `/growth` Organizational Growth Simulator
- `/mastery` Entrepreneurial Mastery Center map: 4 levels, 20 pillars, 100 lessons with actions (pillars 6 to 15 are open as Academy lessons 51 to 100)

The simulator’s default scenario is 5 people, 2 new members per active builder, 40% active, 90% monthly retention, 12 months. It lands on 42, 349, and 2,913. That illustration is not a forecast and not an earnings claim.

# Activation Academy

A lesson library for [No Time to Waste](https://notimetowastepodcast.com). The entrance is **100 Ways to Recognize Your Next**. The Academy now holds one hundred lessons. The first fifty are story clips. Lessons 51 to 100 each feature a named voice and a source talk, and play an excerpt once its cut is added to `src/lib/cuts.ts`.

Every lesson is open from the start, so people can take the modules they choose in the order they choose. Recording an action counts the lesson toward the total of 100. Progress stays in the browser.

## How a lesson works

1. The story, when a clip is ready, starts at a marked time and runs between 30 seconds and 3 minutes.
2. At the stop time the YouTube player is removed and the screen goes black. The takeaway is never placed on that screen.
3. Under the screen: the Activation takeaway, the pillar, one best practice, and the action the participant writes down.

Forty-three lessons play a clip. The seven Zig Ziglar lessons have no clip because YouTube reports the supplied upload (`AbsGvYcL-Po`) as not found. They keep the takeaway and action. Add a verified replacement by removing it from `unavailableVideos` in `src/lib/curriculum.ts` once the start and stop times are checked against the new upload.

The rest of this section describes the clips that play. Each one starts at the supplied review window and runs twice as long (`CLIP_STRETCH` in `src/lib/curriculum.ts`), capped at the end of the video, and unloads the YouTube player at the stop time so the screen goes black. The takeaway and the action sit under the player.

Three windows follow the editorial cut, not only the shorter review marker:

| Lesson | Story | Window |
| --- | --- | --- |
| Starting over after Apple | Steve Jobs, Stanford 2005 | 6:27–8:20, through the line about becoming a beginner |
| The teacher who saw his potential | Les Brown | 17:21–19:16, ending as the next story begins |
| How giving grew from a personal act | Tony Robbins | 16:31–17:30 |

The other forty-seven use the in and out points from the collection. A frame check in playback can still move `start` and `end` in `src/lib/curriculum.ts` if a sentence lands a moment later.

## Run it

```bash
npm install
npm run dev
```

The dev server uses port **4317**.

```bash
npm test
npm run build
```

## Objection Eliminator (private preview)

The rehearsal gym lives at `/eliminator`. It is confidential until release.

Deploy it only as a **private or password-protected** site. Do not publish it on the public web, do not list it in an app store, and do not turn off the noindex rules. `robots.txt` disallows `/eliminator`. Set `OE_PREVIEW_CODE` so the preview asks for a code. Leave the Supabase and Anthropic keys blank to run the demo: progress stays in the browser and spoken answers use the built-in rubric.

```bash
npm run objections
npm run seed
npm run dev
```

`npm run seed` checks that the library is 25 families and 500 objections, then upserts into Supabase when `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set. The SQL migration is `supabase/migrations/20261202120000_objection_eliminator.sql`. Stripe Checkout is intentionally not connected.

Owner: No Time To Waste LLC, Troy, Michigan.

## On the podcast site

When you are ready to add the button on notimetowastepodcast.com, point **100 Ways to Recognize Your Next** at this academy’s home page. This repo does not change the live podcast site.

The boardroom photograph in `public/boardroom.jpg` is both the entrance and the classroom. An hourglass of glowing gold sand stands in the center of the table. On a wide screen the same story plays on both overhead displays, each warped to its own angle in the photo (`src/lib/perspective.ts`). A muted twin of the video stays in step with the main player. On a phone the photo shrinks to a header and a single full-width player sits below it so the story stays large enough to watch.
