import { defineConfig } from 'vite';

export default defineConfig({
  root: import.meta.dirname,
  base: './', // the built site must open from any folder
  build: { chunkSizeWarningLimit: 1000 }, // kB: three.js alone is over the default 500
});
