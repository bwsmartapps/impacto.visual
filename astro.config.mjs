// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Endereço do site. Hoje: GitHub Pages, na pasta /impacto.visual.
// Com domínio próprio, troque SITE_URL pelo domínio e BASE por '/'.
const SITE_URL = 'https://bwsmartapps.github.io';
const BASE = '/impacto.visual';

export default defineConfig({
  site: SITE_URL,
  base: BASE,
  integrations: [sitemap({ filter: (page) => page.endsWith('/') })],
  build: { inlineStylesheets: 'always' },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Archivo',
      cssVariable: '--font-archivo',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/archivo-latin.woff2'],
            weight: '100 900',
            stretch: '62% 125%',
            style: 'normal',
            unicodeRange: ['U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC', 'U+0304', 'U+0308', 'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193', 'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD'],
          },
        ],
      },
    },
  ],
});
