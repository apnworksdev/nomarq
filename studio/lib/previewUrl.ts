import type { SanityDocumentLike } from 'sanity';

import { previewSiteUrl } from './site';

type GetClient = (options: { apiVersion: string }) => {
  fetch: <T>(query: string, params?: Record<string, unknown>) => Promise<T>;
};

const singletonPaths: Record<string, string> = {
  home: '/',
  about: '/about',
  footer: '/',
  privacyPolicy: '/privacy-policy',
  legalNotice: '/legal-notice',
  cookiesPolicy: '/cookies-policy',
};

const slugOf = (document: SanityDocumentLike) =>
  (document.slug as { current?: string } | undefined)?.current;

/** Page on the preview site where this document can be seen, or undefined. */
export async function resolvePreviewUrl(
  document: SanityDocumentLike,
  getClient: GetClient,
): Promise<string | undefined> {
  if (!previewSiteUrl) {
    return undefined;
  }

  if (document._type in singletonPaths) {
    return previewSiteUrl + singletonPaths[document._type];
  }

  const slug = slugOf(document);

  if (document._type === 'project') {
    return slug ? `${previewSiteUrl}/projects/${slug}` : `${previewSiteUrl}/projects`;
  }

  if (document._type === 'journal') {
    const categoryRef = (document.category as { _ref?: string } | undefined)?._ref;
    const section = categoryRef
      ? await getClient({ apiVersion: '2025-02-19' }).fetch<string | null>(
          `*[_id == $id][0].section`,
          { id: categoryRef },
        )
      : null;
    const base = `${previewSiteUrl}/about/${section === 'initiatives' ? 'initiatives' : 'recognition'}`;
    return slug ? `${base}/${slug}` : base;
  }

  return previewSiteUrl;
}
