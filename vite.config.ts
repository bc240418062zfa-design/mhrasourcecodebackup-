import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      sourcemap: false,
      modulePreload: {
        // Animation chunks are fetched on demand by dynamic import;
        // never preload them ahead of first paint.
        resolveDependencies: (_filename, deps) =>
          deps.filter((dep) => !/vendor-(pixi|gsap|anime)/.test(dep)),
      },
      chunkSizeWarningLimit: 700,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              // Animation libraries load lazily via dynamic import — keep each
              // in its own chunk so they never block first paint.
              if (id.includes('node_modules/pixi.js') || id.includes('node_modules/@pixi/')) {
                return 'vendor-pixi';
              }
              if (id.includes('node_modules/gsap')) {
                return 'vendor-gsap';
              }
              if (id.includes('node_modules/animejs')) {
                return 'vendor-anime';
              }
              // Everything else stays in one framework chunk, exactly as
              // before: splitting React-adjacent packages apart created a
              // circular chunk that broke rendering.
              return 'vendor-framework';
            }
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
