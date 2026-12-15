import { createClient } from '@sanity/client';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET;

/** True on the preview site, which shows Sanity drafts on every request. */
export const isPreview = import.meta.env.PREVIEW === 'true';

// The live site is static HTML built at deploy time: building it without Sanity
// would publish empty pages, so fail the deploy instead.
if (!projectId || !dataset) {
  throw new Error(
    'Missing PUBLIC_SANITY_PROJECT_ID or PUBLIC_SANITY_DATASET. Copy web/.env.example to web/.env and fill in your Sanity project details.',
  );
}

const token = import.meta.env.SANITY_VIEWER_TOKEN;

if (isPreview && !token) {
  throw new Error('PREVIEW=true needs SANITY_VIEWER_TOKEN (a Sanity token with Viewer access) to read drafts.');
}

export const sanity = isPreview
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2025-02-19',
      useCdn: false,
      token,
      perspective: 'drafts',
    })
  : createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      useCdn: false,
    });
