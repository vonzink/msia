# MSIA website: handoff for Claude Code

Mountain State Insurance Agency (msins.us) redesign. Written 2026-12-28.
Owner: Zachary. Local project folder on his Mac: `/Users/zacharyzink/zvzsolutions/MSIA`

## The job

Turn an approved five-page design into paste-ready pages for GoHighLevel (GHL).
Zachary hosts sites in GHL by pasting code into pages. He does not want AWS,
Astro, or GHL AI Studio for this build. Logins may come in a later build, not now.

The design is approved ("I love it"). Do not redesign it. Port it.

Approved design (live, clickable): https://claude.ai/code/artifact/ec22d386-3228-4082-bf89-4823bf23da78
Page "Round 2: The living property" is the approved one. "Round 1" was rejected; ignore it.

## What is in this package

| Folder | What it is | Status |
|---|---|---|
| `scene/src/` | The live 3D property (three.js 0.188). Plain JS modules. | Final. Reuse as is. |
| `scene/shot.mjs`, `stills.json` | Renders the still images used as posters and tiles. | Works; paths are hardcoded for a Linux box (see below). |
| `scene/test.mjs` | Click-through test of all five pages. | Works against the design format only; rewrite for the new build. |
| `pages/*.html` | Page sources: markup, then `<!--JS-->`, then the page's logic. | Markup and copy are final. Logic must be ported. |
| `pages/build.py` | Stitches header, footer, shared styles and scripts into each page. | Read it for the shared pieces; replace it with the new build. |
| `pages/disc.html` | Four legal disclosure paragraphs, verbatim from msins.us. | Do not reword. |
| `assets/stills/` | 16 WebP stills rendered from the scene. | Final for the current scene. |
| `assets/photos/` | Logo, Jamy and Robert photos, taken from the live site. | Final. |
| `reference/built/` | The five pages as built for the design tool. | Reference only. Will not run outside that tool. |
| `reference/screens/` | Screenshots, desktop and phone. | Reference. |

## The one thing that will trip you up

The page sources are written for Claude's design tool, not for a browser. They use
a small template language that has to be ported to plain HTML + TypeScript:

- `{{name}}` is a value from the page's `renderVals()`.
- `<sc-for list="{{items}}" as="o">…</sc-for>` repeats its children.
- `<sc-if value="{{x}}">…</sc-if>` shows its children when true.
- `onClick="{{fn}}"`, `ref="{{stage}}"`, `value="{{zip}}"` bind to the page class.
- `class Component extends Page` holds state; `Page` (in `build.py`, the `BASE` string) starts the scene.
- `@HEADER@`, `@FOOT@`, `@B1@`, `@STAGE(poster|alt|position)@`, `@name@` are build tokens from `build.py`.
- Links end in `.dc.html` and images are `/_blob/<id>`. Both must become real URLs.

The logic is small (about 30 lines a page). Each page needs: render a few button
groups from arrays, toggle `aria-pressed`, call `scene.set({...})`, and on Quote,
step through four screens.

## Suggested build

Zachary's preferences: clean, organized, maintainable, professional grade, one step
at a time, right language for the job. Ask him when unsure.

```
msia-site/
  src/
    partials/      header.html, footer.html, disclosures.html
    pages/         home.html, home-insurance.html, buying-a-home.html, quote.html, team.html
    styles/        base.css (tokens, type), depth.css (buttons, cards)
    scripts/       page logic in TypeScript, one file per page + shared scene loader
    scene/         the 3D source from this package
  assets/          stills, photos
  build/           build script (Node): inlines partials, CSS and page JS
  dist/            one paste-ready .html per page  +  msia-scene.js
```

- Each `dist/<page>.html` is one self-contained block: scoped CSS, markup, a small script.
- `msia-scene.js` (about 620 KB, 160 KB gzipped) is too big to paste. It has to be hosted and loaded with a `<script src>`.
- Bundle the scene with: `npx esbuild src/index.js --bundle --minify --format=iife --outfile=msia-scene.js` (exposes `window.MSIAScene`).
- Scope every CSS rule under one wrapper class (for example `.msia`) so GHL's own styles and ours do not fight. The current class names (`b3`, `c3`, `k3`, `p3`, `t3`, `i3`) are short on purpose for the design tool; rename them to readable names.

## Scene API (keep it)

```js
const scene = new MSIAScene(canvas, { home: 'house', truck: true, land: 'nd', view: 'hero' });
scene.set({ home: 'cabin', land: 'co', night: true });   // animates to the new state
scene.destroy();
```

State keys: `home` (house, renters, condo, manufactured, cabin, none), `truck`, `car`,
`land` (nd, co), `night`, `lights`, `lift` (roof off), `sold`, `shift`, `view`, `samples`.
Views: hero, center, quote, whole, shed, inside, walk, away, auto, drive.

How it draws: one quick frame while anything moves. When it stops, it averages up to
48 frames with slightly different light (24 on small screens) for soft shadows, then
stops drawing. It gives itself about 2.5 seconds; a device too slow for 8 passes keeps
the quick frame. It pauses when scrolled off screen.

Every page shows a still image first and fades the canvas in over it, so a device
with no WebGL still gets the picture. Keep that.

## Design rules to carry over

- Fonts: Funnel Display (headings, 500) and Funnel Sans (body), from Google Fonts.
- Colors: navy `#034451`, ink `#0b2a31`, deep `#02303a` / `#021b22`, lime `#88c62d`, mist `#eef4ec` / `#dfeae6`.
- Sister brand to MSFG: same triangle logo and greens, own fonts and layout.
- Home page pushes "call" and "get a quote" equally.
- Light daytime look. No shield icons, no dark hero. (Obie is the closest-looking competitor; stay distinct.)
- One H1 per page, real buttons and labels, visible keyboard focus, reduced-motion respected.
- Do not use the phrase "Clickable Coverage". It is a registered trademark.

## Not done / not verified

Be straight with Zachary about these. None are solved.

1. **Where `msia-scene.js` lives.** Unconfirmed whether GHL's media library accepts `.js` files. Test it first. If it does not, he needs a free static host; he has said no to paying for AWS.
2. **GHL "Optimize JavaScript" toggle** can delay custom code. Test with it on and off.
3. **The quote form does not send anything.** The last step shows a thank-you screen only. It needs to post to GHL (form or inbound webhook). GHL external tracking may capture a custom HTML form; that needs a test on a real GHL page.
4. **Who receives quote requests** (Jamy or Robert) is unanswered.
5. **Speed on real devices is unmeasured.** All checks ran on a software renderer, which is too slow to run the soft-light pass, so that pass has only been seen in the rendered stills. Check a mid-range phone and an older laptop.
6. **The pointer tilt on the home page tiles** was not exercised by the automated test.
7. **Content awaiting approval.** See `docs/CONTENT-APPROVALS.md` in his MSIA folder: phone, address, bios, license numbers and the MSFG relationship wording are listed as unapproved. Coverage copy needs an agent's sign-off.
8. **Placeholders on the home page:** the customer review and five carrier logos.
9. **Only one coverage page exists** (Home insurance). Auto, renters, condo, manufactured and cabin tiles currently link to the quote page. Zachary has not said which is next, or whether MSIA sells business insurance.
10. Footer links to privacy and terms point at the current msins.us pages.

## What was verified

- All five pages click through with the live scene: hero choices rebuild the property, choices carry to the quote page (localStorage key `msia-build`), roof lifts, night and lights-off states, the four quote steps reach the thank-you screen.
- No page errors. No sideways scroll at 390 px wide on any page.

## Tooling notes

- `shot.mjs` and `test.mjs` hardcode `/usr/bin/google-chrome` and `/home/claude/...` paths. Change them for macOS.
- `test.mjs` depends on the design tool's runtime file and cannot run elsewhere. Rewrite it with Playwright against `dist/`.
- `node shot.mjs stills.json` re-renders the stills. Add `"samples": 40` to a job's state for full-quality light (slow on software rendering; fast on a real GPU).
- three.js 0.188 removed `PCFSoftShadowMap`; the scene uses `PCFShadowMap`.

## First steps

1. Read this file, `pages/build.py` and `pages/Home.html`.
2. Propose the repo layout and build to Zachary before writing code.
3. Build the Home page only. Get `dist/home.html` rendering locally with the scene.
4. Answer open question 1, then paste Home into a hidden GHL page and check it on a phone.
5. Then the other four pages, then the quote form wiring.
