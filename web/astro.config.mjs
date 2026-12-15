// @ts-check
import netlify from '@astrojs/netlify';
import { defineConfig } from 'astro/config';

/**
 * One codebase, two Netlify sites:
 * - Live site (PREVIEW unset): every page is built to static HTML at deploy time.
 *   Content published in Sanity shows up after the "Deploy" button in the Studio.
 * - Preview site (PREVIEW=true): every page is rendered on each request with
 *   Sanity drafts, so editors see their changes before publishing or deploying.
 * API routes (src/pages/api) always run on the server.
 */
const isPreview = process.env.PREVIEW === 'true';

/** @returns {import('astro').AstroIntegration} */
function renderMode() {
  return {
    name: 'nomarq-render-mode',
    hooks: {
      'astro:route:setup': ({ route }) => {
        if (route.component.startsWith('src/pages/api/')) {
          return;
        }
        route.prerender = !isPreview;
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  adapter: netlify(),
  output: 'server',
  integrations: [renderMode()],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
