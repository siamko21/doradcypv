// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://doradcypv.pl',
  // strony z noindex (po wysłaniu formularza, 404) nie trafiają do mapy strony
  integrations: [sitemap({ filter: (page) => !/\/(co-dalej|404)\/?$/.test(page) })],
  vite: {
    plugins: [tailwindcss()]
  }
});
