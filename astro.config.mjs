// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  // 👇 Usamos la URL temporal de GitHub para que funcione
  site: 'https://rolyyefersonrojas-eng.github.io', 
  base: '/SpiraGrados', 
  
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [sitemap(), icon()]
});
