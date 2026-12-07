import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// base './' permite publicar em subpasta (ex.: GitHub Pages)
export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  server: { port: 5173 }
});
