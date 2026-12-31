# A year in the lab

The profile follows the calendar in `clock/season.js`. The illustrations, clock, gallery and interactive lab all use UTC+3. Each holiday takes priority over the current season. The dates below include both endpoints.

| Celebration | Dates |
| --- | --- |
| Valentine’s Day | February 12–15 |
| Cosmonautics Day | April 8–15 |
| GitHub anniversary | July 11–13 |
| International Cat Day | August 5–10 |
| Programmer’s Day | September 10–15 |
| World Heart Day | September 27–30 |
| Halloween | October 15–31 |
| Christmas and New Year | December 1 – January 30 |

The winter room returns on January 31. Spring starts March 1, summer starts June 1 and autumn starts September 1. The anniversary candle and release number use the year of the account’s creation, 2023. The annual cycle needs no scheduled jobs or commits.

## Light in the room

Each of the twelve themes has five views of the same room. The schedule uses a seasonal curve in UTC+3, rounded to 15 minutes. These are artistic lighting cues. They do not depend on a visitor’s location.

| Light begins | Around June 21 | Around December 21 |
| --- | --- | --- |
| Dawn | 03:30 | 07:30 |
| Day | 05:30 | 09:30 |
| Sunset | 19:30 | 15:30 |
| Dusk | 21:00 | 17:00 |
| Night | 22:30 | 18:30 |

`lighting.mjs` grades the interior textures and projects the light across the desk, the lamp, JDE and Digital Expert. `village.mjs`, `nature.mjs` and `arcade.mjs` draw the views through the window. The build writes the five sets to `.build/light/<theme>/<light>/`. Both the animated and the still versions use the same window and lighting.

The [gallery](https://somemedic.github.io/SomeMedic/themes/) and [interactive lab](https://somemedic.github.io/SomeMedic/) follow the clock while open. A [sunset preview](https://somemedic.github.io/SomeMedic/themes/?light=sunset#summer) changes only that URL. Select Auto to return to the current light. The clock always shows the actual local time.

## Building and testing

Run these commands from the repository root with Node 22.15 or newer.

```sh
node scripts/build.mjs
node scripts/check.mjs
```

The build writes the Christmas illustrations to `docs/art/`, the original lab fallback to `docs/art/night/` and the other eleven editions to the ignored `.build/` directory. It copies the calendar to GitHub Pages, generates the README and reuses the same HTML in the [gallery](https://somemedic.github.io/SomeMedic/themes/). The tests check the five lighting transitions on every calendar day from 2026 to 2036, the live and forced SVGs, clock rollover, resources and links.

* `room.mjs` draws the lab and project cards. `editions.mjs` composes the extra artwork from `nature.mjs`, `festival.mjs` and `arcade.mjs`.
* `yukon.mjs` draws the full-width Yukon link. `yukon-valley.mjs` paints the landscape for the selected light and `yukon-browser.mjs` reuses it as the browser wallpaper. The new tab remains visible with reduced motion. The mark in `tiles/yukon.svg` is the [Yukon app icon](https://github.com/SomeMedic/Yukon/blob/main/assets/brand/yukon/source/app-icon.svg).
* `frame.mjs` handles the editor, the rotating Earth, phone layouts and reduced motion. `sky.mjs` adds editor details, orbital illustrations and decorations beside the clock.
* `cat.mjs` and `wardrobe.mjs` draw Pulse, the action buttons, themed costumes and the ECG. Keep the two picture links in each row adjacent so the separate controls line up.
* `decor.mjs`, `holiday.mjs`, `stockings.mjs` and `orbit.mjs` supply the Christmas tree, village, sleigh, stockings and lights. Seeded textures line up across image seams.
* `docs/lab.js` preserves the selected file and Pulse progress through a change of theme. Interactions are saved in the visitor’s browser. A preview URL such as `?theme=space#pulse` pins just that page. Leaving out the parameter restores the automatic calendar.
* The gallery uses 548 × 226 JPEG screenshots of the still hero under `docs/themes/thumbs/`. After an art change, refresh the affected thumbnails from `.build/light/<theme>/<light>/still/lab.svg`. Name the night screenshot `<theme>.jpg` and the others `<theme>-<light>.jpg`. The anniversary tile loads a live still so its candle count stays current.

## Publishing

Run `node scripts/package-clock.mjs` after building and testing. It prints the path of a clean staging directory. The package shares textures across themes, compresses each drawing set and restores the self-contained images for GitHub on demand. Deploy this directory to the existing `somemedic-pulse-clock` project on Vercel. Verify the production URLs before pushing the README and Pages files to `main`. GitHub Pages serves `/docs`.

The README requests `/art/<name>.svg` with a revision covering every edition and all applicable lighting phases and `/time.svg?theme=auto` or `auto-still`. The image cache expires before each change. A previously opened GitHub tab may need a reload. Each clock starts from server time and advances with CSS steps. The original plain clock and fixed Christmas URLs still work.

The original lab textures are in `scripts/tiles/`. The rotating Earth is a 3D rendering using [NASA Earth Observatory, Black Marble 2016](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/). Lighting is artistic.
