// @ts-check
// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon'; // 👈 Nueva importación

// https://astro.build/config
export default defineConfig({
  site: 'https://spiragrados.spiratech.pe', // 👈 También agregamos tu dominio
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [sitemap(), icon()] // 👈 Agregamos icon() aquí
});