# Activation Academy

A lesson library for [No Time to Waste](https://notimetowastepodcast.com). The entrance is **100 Ways to Recognize Your Next**. The first fifty lessons are the foundation of a hundred-lesson curriculum.

Each lesson asks for one recorded action before the next lesson opens. Progress stays in the browser.

## How a lesson works

1. The story, when a clip is ready, starts at a marked time and runs between 30 seconds and 3 minutes.
2. At the stop time the YouTube player is removed and the screen goes black. The takeaway is never placed on that screen.
3. Under the screen: the Activation takeaway, the pillar, one best practice, and the action the participant writes down.

Three stories are in the boardroom now:

| Lesson | Story | Window |
| --- | --- | --- |
| 6 · When the title is gone | Steve Jobs, Stanford 2005 | 6:27–8:20 |
| 11 · The label that outlived its author | Les Brown | 17:21–19:51 |
| 41 · Giving people can join | Tony Robbins | 16:31–18:56 |

The Jobs window follows the public text of the commencement address from the public push-out through the line about a creative period. The Brown and Robbins windows use the start times from the editorial brief and run about two and a half minutes. Those two endings still need a frame check in playback. Change `start` and `end` in `src/lib/curriculum.ts`.

The other forty-seven lessons have the commentary, the exercise, and the action. The screen says the story is still being cut. Drop a `clip` on the lesson when the in and out points are verified.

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

## On the podcast site

When you are ready to add the button on notimetowastepodcast.com, point **100 Ways to Recognize Your Next** at this academy’s home page. This repo does not change the live podcast site.

The two library images named in the brief (`100 Ways to Recognize Your Next.png` and `100 Ways to Recognize Your Next Leader.png`) and the virtual entrance HTML were not in this workspace. The boardroom is drawn to that brief: black and gold, a presenter screen, an hourglass, and a seated room. Replace the scene in `src/components/boardroom.tsx` when those files are available.
