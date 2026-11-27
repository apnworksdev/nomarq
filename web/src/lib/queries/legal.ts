import type { Locale } from '../i18n';
import type { LegalPageDocument, LegalPageId } from '../legal';

export function legalPageQuery(documentId: LegalPageId) {
  // Spanish body when filled in; otherwise the English one.
  return `*[_id == "${documentId}"][0] {
  "body": select($language == "es" && count(bodyEs) > 0 => bodyEs, body)
}`;
}

export type LegalPageQueryParams = {
  language: Locale;
};

export type { LegalPageDocument };
