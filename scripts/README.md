# The night shift and Christmas at the lab

The Christmas edition starts on December 1 at 00:00 UTC+3 and the regular night shift returns on January 31 at 00:00 UTC+3 each year. The same calendar in `clock/season.js` drives the profile clock, the illustrations and the interactive lab. No scheduled job or annual commit is needed.

Run these commands from the repository root with Node 22.15 or newer.

```sh
node scripts/build.mjs
node scripts/check.mjs
```

The profile uses self-contained images because GitHub sanitizes Markdown. The links in `layout.mjs` open the matching action on [GitHub Pages](https://somemedic.github.io/SomeMedic/). Three image rows let the actions work separately. Keep each pair of image tags adjacent, with no whitespace between them.

* `pixel.mjs` and `holiday.mjs` draw transparent PNG layers with Node's built-in zlib. A seeded generator places needles and snowflakes consistently across image seams. SVG handles moving layers, flurries and glints.
* `decor.mjs` draws the Christmas tree, costumes and project decorations. `orbit.mjs` adds the sleigh and the snow globe. `stockings.mjs` draws the mantel and action icons.
* `room.mjs` controls the lab, the screens and the two project scenes.
* `frame.mjs` controls the editor, mobile layout, reduced motion fallback and the Earth animation. The editor switches files every eight seconds.
* `cat.mjs` assembles Pulse and its buttons. `docs/lab.js` handles the interactive page. Progress is per browser, with no tracking or remote storage.
* GitHub Pages serves `/docs` on `main`. The build copies the calendar to `docs/season.js`. The page checks the date on each tick, on return to the tab and when restoring from browser history. The selected file and saved Pulse progress survive the change.
* Vercel serves the README images at `/art/<name>.svg` from two bundled sets. Its cache expires before the next boundary. The image proxy receives a revalidation request. A previously opened GitHub tab may need a reload after midnight.
* The clock uses server time in UTC+3 and CSS steps for minute and hour rollovers. The profile requests `?theme=auto` or `?theme=auto-still`. The plain clock and the fixed `noel` and `noel-still` variants still work.

## Publishing changes

The build produces Christmas illustrations under `docs/art/` and the regular set under `docs/art/night/`, including small and reduced-motion variants. The version on each image URL covers both drawings. The tests check the packaged files against both sets and exercise both cutoffs for eleven seasons.

After editing artwork or calendar logic, build and test, then run `node scripts/package-clock.mjs`. This prints the path of a clean staging directory containing the widget and the 68 public README images. Deploy that directory to the existing `somemedic-pulse-clock` project on Vercel. Verify the production URLs before pushing the README and Pages files. The clock directory alone lacks the two sets of illustrations.

The original night-shift illustrations are packed as textures in `tiles/`. The rotating Earth is a 3D rendering using [NASA Earth Observatory, Black Marble 2016](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/). Lighting is artistic. The two Earth source files in `docs/art/` are also used directly on the interactive page.
