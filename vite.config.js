import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    target: 'es2020',
    sourcemap: false,          // don't publish source maps
    modulePreload: { polyfill: false }, // no inline polyfill script → strict CSP
    rollupOptions: {
      output: {
        // Separate long-lived chunks: React rarely changes, clinical data
        // changes occasionally, UI changes most. Repeat visits re-download less.
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
          if (id.endsWith('/src/data.js')) return 'data';
        },
      },
    },
  },
  preview: { port: 4173 },
});
