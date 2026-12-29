# MSIA site

Mountain State Insurance Agency website (msins.us). The pages are built here and pasted
into GoHighLevel (GHL) code elements. The approved design and its history are in
`handoff/HANDOFF.md`.

## Layout

```
src/
  pages/      one file per page: front matter comment, then markup
  partials/   header, footer, disclosures (legal text, do not reword), stage (3D picture)
  styles/     base.css (tokens, type), depth.css (buttons, cards), shell.css (header, footer),
              pages/<page>.css
  scripts/    <page>.ts and shared/ (TypeScript)
  scene/      the live 3D property (three.js, plain JavaScript)
assets/       stills and photos
build/        build.mjs and the local preview shell
handoff/      the original design sources, for reference while pages are ported
dist/         build output (not in git)
```

## Commands

Run all of them from this folder.

| Command | Result |
|---|---|
| `npm install` | Installs the build tools. Run once. |
| `npm run build` | Full pages in `dist/local/` for a browser on this machine. |
| `npm run preview` | Serves `dist/local/` at http://127.0.0.1:4173/home.html |
| `npm run typecheck` | Type-checks the page scripts. |
| `npm run build:ghl` | Paste-ready blocks in `dist/ghl/`. Needs the hosted URLs in `site.config.json`. |

## How a page gets to GHL

1. `msia-scene.js` and the files in `assets/` are hosted outside GHL, because GHL Media
   Storage refuses `.js` files. They are in the public repo `vonzink/msia-assets`, served
   by GitHub Pages at `https://vonzink.github.io/msia-assets/`. `site.config.json` points
   `targets.ghl.sceneUrl` and `targets.ghl.assetBase` there.
   After a change to the scene or to an image: run `npm run build`, copy
   `dist/local/msia-scene.js` and `assets/` into the `msia-assets` repo, commit and push.
   A different host needs only new values for `sceneUrl` and `assetBase` (or one
   `assetUrls` entry for each asset when the files do not share a base address).
2. Run `npm run build:ghl`. The build stops and lists every URL that is missing.
3. Paste the full contents of `dist/ghl/<page>.html` into one code element on the GHL page.
   On macOS, `pbcopy < dist/ghl/<page>.html` puts the block on the clipboard.
4. Set the padding of the GHL section that holds the code element to 0. The block cannot
   remove space above itself.

Each block holds the fonts, the CSS, the markup and a small script. Every CSS rule is inside
`.msia`, so GHL's styles and ours stay apart.

GHL puts a code element in a column with a maximum width (about 1170px). The design goes from
edge to edge, so each block stretches itself to the full window width when it starts
(`src/scripts/shared/full-width.ts`). No GHL width setting is necessary.

The menu links in the `ghl` target expect these page paths: `/` (Home), `/home-insurance`,
`/buying-a-home`, `/quote` and `/team`. They are in `site.config.json` under
`targets.ghl.links`.

## Rules

- Do not edit files in `dist/`. Change `src/` and build again.
- The design is approved. Port it; do not redesign it.
- Do not use the phrase "Clickable Coverage". It is a registered trademark.
