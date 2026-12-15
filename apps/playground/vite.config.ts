import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// base './' so the built site works from any sub-path (GitHub Pages, a folder on a server).
export default defineConfig({
  base: './',
  plugins: [vue()],
  server: { host: '127.0.0.1', port: 9090, strictPort: true },
  build: { chunkSizeWarningLimit: 2000 },
});
