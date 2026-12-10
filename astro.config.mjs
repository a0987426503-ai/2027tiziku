import { defineConfig } from 'astro/config';

const siteUrl = (process.env.SITE_ORIGIN || 'https://2027tiziku.blog').replace(/\/+$/, '');

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      assetsInlineLimit: 4096,
    },
  },
});
