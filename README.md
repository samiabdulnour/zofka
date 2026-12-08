# Zofia – portfolio

Portfolio site for Zofia, typographer and graphic designer. A static site built
with [Astro](https://astro.build) and published on GitHub Pages.

Everything on the site right now is placeholder content.

## Where things are

| What | Where |
| --- | --- |
| Name, intro, About page texts, email, links | `src/site.ts` |
| Projects (one folder each) | `src/content/projects/` |
| Colours, type sizes, spacing | top of `src/styles/global.css` |
| Typeface files | `src/assets/fonts/`, listed in `astro.config.mjs` |

## Adding a project

1. Make a folder in `src/content/projects/`. Its name becomes the address:
   `my-project` is published at `/work/my-project/`.
2. Put the images in it (JPG or PNG, around 2400 px wide is plenty; smaller
   versions are generated automatically).
3. Add an `index.md` like this:

```md
---
title: Project title
year: 2026
category: Typography
client: Client name          # optional
scope: Typeface, specimen    # optional
summary: One sentence about the project, for search engines and link previews.
order: 1                     # position on the home page, lower comes first
cover: ./cover.jpg           # shown on the home page, cropped to 4:3
coverAlt: What the cover shows
images:
  - src: ./01.jpg
    alt: What the picture shows
  - src: ./02.jpg
    alt: What the picture shows
    size: half               # two "half" images sit side by side
  - src: ./03.jpg
    alt: What the picture shows
    size: half
    caption: Optional caption
# draft: true                # keeps the project off the site
---

The project description goes here, as ordinary paragraphs.
```

## Running it on your computer

Needs [Node.js](https://nodejs.org) 22.23 or newer.

```bash
npm install
```

```bash
npm run dev
```

The site is then at http://localhost:4321 and updates as you edit.
`npm run build` produces the finished site in `dist/`.

## Publishing

Every change that lands on the `main` branch is built and published by
`.github/workflows/deploy.yml`. This needs GitHub Pages switched on once:
repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The site is then at https://samiabdulnour.github.io/zofka/. For a custom
domain, add it in the same Pages settings and change `SITE_URL` and `BASE_PATH`
in the workflow file as described there.

## Before launch

- Replace the placeholder texts in `src/site.ts` and the placeholder projects.
- Set `launched: true` in `src/site.ts`. Until then every page asks search
  engines not to index it.

## Typeface

The site is set in Instrument Sans (SIL Open Font License, see
`src/assets/fonts/OFL.txt`). To use another typeface, put its `.woff2` files in
`src/assets/fonts/` and list them in the `fonts` section of `astro.config.mjs`.
