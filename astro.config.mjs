import { defineConfig, fontProviders } from 'astro/config';

// On GitHub Pages the deploy workflow sets these two, so the site works both at
// https://<user>.github.io/zofka/ and later on a custom domain without changes here.
const site = process.env.SITE_URL || undefined;
const base = process.env.BASE_PATH || '/';

// Character ranges covered by the two font files (basic Latin, and the
// extended set with Central European diacritics).
const latin =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const latinExt =
  'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';

const fontFile = (name) => `./src/assets/fonts/${name}.woff2`;

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',

  // The site typeface. To use another one, put its .woff2 files in
  // src/assets/fonts/ and list them here. Nothing else needs to change.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Instrument Sans',
      cssVariable: '--font-sans',
      fallbacks: ['Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: [fontFile('instrument-sans-latin-wght-normal')],
            weight: '400 700',
            style: 'normal',
            unicodeRange: [latin],
          },
          {
            src: [fontFile('instrument-sans-latin-ext-wght-normal')],
            weight: '400 700',
            style: 'normal',
            unicodeRange: [latinExt],
          },
          {
            src: [fontFile('instrument-sans-latin-wght-italic')],
            weight: '400 700',
            style: 'italic',
            unicodeRange: [latin],
          },
          {
            src: [fontFile('instrument-sans-latin-ext-wght-italic')],
            weight: '400 700',
            style: 'italic',
            unicodeRange: [latinExt],
          },
        ],
      },
    },
  ],
});
