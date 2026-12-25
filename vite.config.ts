import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 900,
    modulePreload: {
      resolveDependencies: (_url, deps) =>
        deps.filter((d) => !/(pixi|gsap|anime)-/.test(d)),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/pixi.js')) return 'pixi';
          if (id.includes('node_modules/gsap')) return 'gsap';
          if (id.includes('node_modules/animejs')) return 'anime';
          if (id.includes('node_modules/motion')) return 'motion';
          if (id.includes('node_modules/react')) return 'framework';
          return undefined;
        },
      },
    },
  },
});
