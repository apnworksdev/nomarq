import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
    dataset: process.env.SANITY_STUDIO_DATASET!,
  },
  // Deploys to https://nomarq.sanity.studio without prompting for a hostname.
  studioHost: 'nomarq',
});
