import { createClient, type SanityClient } from '@sanity/client';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET;

function clientWithoutConfig(): SanityClient {
  return {
    fetch: async () => null,
  } as SanityClient;
}

export const sanity: SanityClient =
  projectId && dataset
    ? createClient({
        projectId,
        dataset,
        apiVersion: '2024-01-01',
        useCdn: false,
      })
    : clientWithoutConfig();
