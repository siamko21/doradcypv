// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://doradcypv.pl',
  // Adresy bez ukośnika na końcu (co-dalej.html zamiast co-dalej/index.html): Cloudflare Pages serwuje je wprost,
  // bez przekierowania 308, a canonical, mapa strony i linki w reklamach mają tę samą postać.
  trailingSlash: 'never',
  build: { format: 'file' },
  // strony z noindex (po wysłaniu formularza, 404) nie trafiają do mapy strony
  integrations: [sitemap({ filter: (page) => !/\/(co-dalej|404)\/?$/.test(page) })],
  vite: {
    plugins: [tailwindcss()]
  }
});
