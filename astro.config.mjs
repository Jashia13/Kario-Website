// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://kario.pages.dev', // update to your actual Cloudflare Pages domain
  vite: {
    plugins: [tailwindcss()],
  },
});
