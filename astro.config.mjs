// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Old addresses that now live as sections of the home page, plus the preview address
  // the new design used while it was being built.
  redirects: {
    '/about': '/#about',
    '/work': '/#work',
    '/wireframe': '/',
  },

  integrations: [react()],
});