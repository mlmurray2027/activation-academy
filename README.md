# Activating Your Next

The Activation Academy is the boardroom: two overhead screens, a story, and one recorded action. The other instruments are separate pages.

- `/` Academy entrance
- `/tools` the five instruments, each able to stand alone
- `/growth` Organizational Growth Simulator
- `/mastery` Entrepreneurial Mastery Center map: 4 levels, 20 pillars, 100 actions. A title opens in the boardroom only when that lesson has a story.

The simulator’s default scenario is 5 people, 2 new members per active builder, 40% active, 90% monthly retention, 12 months. It lands on 42, 349, and 2,913. That illustration is not a forecast and not an earnings claim.

# Activation Academy

A lesson library for [No Time to Waste](https://notimetowastepodcast.com). The entrance is **100 Ways to Recognize Your Next**. Every open lesson has a story on the screens. Lessons that had no corroborating footage were removed. The missing Zig Ziglar upload was replaced with timed passages from Steve Harvey, Oprah Winfrey, and Jim Rohn.

Every lesson is open from the start, so people can take the modules they choose in the order they choose. Recording an action counts the lesson. Progress stays in the browser.

## How a lesson works

1. The story starts at a marked time and runs between 30 seconds and 6 minutes.
2. At the stop time the YouTube player is removed and the screen goes black. The takeaway is never placed on that screen.
3. Under the screen: the Activation takeaway, the pillar, one best practice, and the action the participant writes down.

The original story clips start at the supplied review window and run twice as long (`CLIP_STRETCH` in `src/lib/curriculum.ts`), capped at the end of the video. The Harvey, Oprah, and Rohn passages are exact windows taken from the public captions, and they are not stretched. The player unloads at the stop time so the screen goes black. The takeaway and the action sit under the player.

Three windows follow the editorial cut, not only the shorter review marker:

| Lesson | Story | Window |
| --- | --- | --- |
| Starting over after Apple | Steve Jobs, Stanford 2005 | 6:27–8:20, through the line about becoming a beginner |
| The teacher who saw his potential | Les Brown | 17:21–19:16, ending as the next story begins |
| How giving grew from a personal act | Tony Robbins | 16:31–17:30 |

The other original stories use the in and out points from the collection. A frame check in playback can still move `start` and `end` in `src/lib/curriculum.ts` if a sentence lands a moment later. Stephen Covey is not in this set: a timed caption for a talk of his own did not come back, and no lesson was attached without one. John C. Maxwell remains on the short lesson already in the first modules.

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
