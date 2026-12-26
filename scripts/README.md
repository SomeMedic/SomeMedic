# The night shift

Rebuild the profile from the repository root with Node 22 or newer.

```sh
node scripts/build.mjs
node scripts/check.mjs
```

The profile uses self-contained images because GitHub sanitizes Markdown. The links in `layout.mjs` open the matching action on [GitHub Pages](https://somemedic.github.io/SomeMedic/). Three image rows let the actions work separately. Keep each pair of image tags adjacent, with no whitespace between them.

* `room.mjs` controls the lab, the screens and the two project scenes.
* `frame.mjs` controls the editor, mobile layout, reduced motion fallback and the Earth animation. The editor switches files every eight seconds.
* `cat.mjs` assembles Pulse and its buttons. `docs/lab.js` handles the interactive page. Progress is per browser, with no tracking or remote storage.
* GitHub Pages serves `/docs` on `main`. The separate Vercel project serves only `clock/`. The clock image uses a server timestamp in UTC+3 with CSS steps for minute and hour rollovers. Image proxies can delay the initial timestamp.

The original night-shift illustrations are packed as textures in `tiles/`. The rotating Earth is a 3D rendering using [NASA Earth Observatory, Black Marble 2016](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/). Lighting is artistic. The two Earth source files in `docs/art/` are also used directly on the interactive page.
