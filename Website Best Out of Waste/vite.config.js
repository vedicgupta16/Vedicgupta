import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        speedInsights: resolve(__dirname, 'speed-insights.js'),
      },
      output: {
        entryFileNames: '[name].js',
        format: 'iife',
        dir: 'dist',
      },
    },
  },
});
