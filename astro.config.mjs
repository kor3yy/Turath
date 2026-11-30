import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://tturatth.com',
  output: 'static',
  integrations: [react()],
  redirects: {
    '/blog': '/',
  },
});
