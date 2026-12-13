// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://dannyalmeida.com',
  redirects: {
    '/contact': '/about#contact',
    '/perspective': '/',
  },
});
