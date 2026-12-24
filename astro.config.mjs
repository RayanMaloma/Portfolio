import { defineConfig } from 'astro/config';

// Vercel gives the production domain at build time; canonical and share links follow it.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: domain ? `https://${domain}` : 'https://rayanmaloma.github.io',
  trailingSlash: 'ignore',
});
