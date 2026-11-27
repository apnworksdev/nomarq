import type { Locale } from '../i18n';
import type { LegalPageDocument, LegalPageId } from '../legal';

export function legalPageQuery(documentId: LegalPageId) {
  return `*[_id == "${documentId}"][0] {
  body
}`;
}

export type LegalPageQueryParams = {
  language: Locale;
};

export type { LegalPageDocument };
