import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
  preprocess: vitePreprocess(),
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
};
