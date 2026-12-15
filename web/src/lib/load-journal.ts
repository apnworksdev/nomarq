import type { Locale } from './i18n';
import { defaultLocale } from './i18n';
import { JOURNAL_SECTIONS, type JournalSection } from './journal';
import { journalSlugsBySectionQuery } from './queries';
import { sanity } from './sanity';

type JournalSlugRow = {
  slug?: string | null;
};

/** One static path per recognition or initiatives entry in this locale. */
export async function journalStaticPaths(locale: Locale, section: JournalSection) {
  const rows =
    (await sanity.fetch<JournalSlugRow[] | null>(journalSlugsBySectionQuery, {
      language: locale,
      defaultLanguage: defaultLocale,
      section,
      fallbackCategories: [...JOURNAL_SECTIONS[section].categories],
    })) ?? [];
  const seen = new Set<string>();

  return rows.flatMap((row) => {
    const slug = row.slug?.trim();
    if (!slug || seen.has(slug)) {
      return [];
    }

    seen.add(slug);
    return [{ params: { slug } }];
  });
}
