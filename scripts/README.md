# Profile assets

- `build.mjs` draws every SVG in `assets/`. Edit the text, colours or stack there and run `node scripts/build.mjs`.
- `update-activity.mjs` refreshes `activity.json`. The workflow in `.github/workflows/activity.yml` runs it daily.
- `sources/` holds the site screenshots and the Asyqa logo.

`glyphs.json` contains outlines of [Geist](https://github.com/vercel/geist-font) (SIL Open Font License, see `sources/GEIST-LICENSE.txt`). `icons.json` is based on [Simple Icons](https://simpleicons.org) (CC0).
