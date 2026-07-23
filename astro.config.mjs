// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.example.gr',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
