import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import path from 'path';

export default defineConfig({
  plugins: [
    svelte({
      onwarn: (warning, handler) => {
        const a11yWarnings = [
          'a11y-click-events-have-key-events',
          'a11y-no-noninteractive-element-interactions',
          'a11y-role',
          'a11y-tabindex-no-positive',
        ];
        if (a11yWarnings.includes(warning.code)) return;
        handler(warning);
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: '0.0.0.0',
  },
});
