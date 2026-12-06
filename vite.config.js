import { defineConfig } from 'vite';

// GitHub Pages project sites are served beneath /<repository>/.
// Keep this explicit so assets and client-side navigation resolve on refresh.
export default defineConfig({
  base: '/Lannn/',
  server: { host: true },
  build: { outDir: 'dist' },
});
