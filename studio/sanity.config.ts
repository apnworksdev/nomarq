import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import { deployTool } from './components/DeployTool';
import { resolvePreviewUrl } from './lib/previewUrl';
import { publishWithNotice } from './lib/publishWithNotice';
import { schemaTypes } from './schemas';
import { structure } from './structure';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET;

if (!projectId || !dataset) {
  throw new Error(
    'Missing SANITY_STUDIO_PROJECT_ID or SANITY_STUDIO_DATASET. Copy studio/.env.example to studio/.env and fill in your Sanity project details.',
  );
}

export default defineConfig({
  name: 'default',
  title: 'Nomarq',
  projectId,
  dataset,
  plugins: [
    structureTool({ structure }),
    deployTool(),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
  document: {
    // "Open preview" in each document's menu opens the page on the preview site.
    productionUrl: async (prev, { document, getClient }) =>
      (await resolvePreviewUrl(document, getClient)) ?? prev,
    actions: (prev) =>
      prev.map((action) => (action.action === 'publish' ? publishWithNotice(action) : action)),
  },
});
