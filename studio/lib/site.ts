/**
 * Netlify settings the Studio needs, read from studio/.env at build/deploy time
 * (see studio/.env.example). All of them are safe to ship in the Studio bundle.
 */
export const netlifyBuildHook = process.env.SANITY_STUDIO_NETLIFY_BUILD_HOOK || '';
export const netlifySiteId = process.env.SANITY_STUDIO_NETLIFY_SITE_ID || '';
export const liveSiteUrl = (process.env.SANITY_STUDIO_LIVE_URL || '').replace(/\/$/, '');
export const previewSiteUrl = (process.env.SANITY_STUDIO_PREVIEW_URL || '').replace(/\/$/, '');

export const DEPLOY_TOOL_NAME = 'deploy';
