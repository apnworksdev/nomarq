import type { Locale } from '../i18n';
import type { JournalCard, JournalEntry, JournalSection } from '../journal';
import { joinReferencedNames, localizedSlug, matchesSlug, t } from './localized';
import { imageProjection } from './shared';

const validJournalFilter = `_type == "journal" && defined(title.en) && defined(slug.current)`;

const localizedCategoryProjection = `
  "category": select(defined(category->slug.current) => category->slug.current, category),
  "categorySection": category->section,
  "categoryLabel": select(
    $language == "es" => coalesce(category->titleEs, category->titleEn),
    coalesce(category->titleEn, category->titleEs)
  )
`;

const localizedJournalCardProjection = `
  "title": ${t('title')},
  ${localizedCategoryProjection},
  year,
  "slug": ${localizedSlug},
  "coverImage": images[0] ${imageProjection}
`;

const localizedJournalListProjection = `
  _id,
  ${localizedJournalCardProjection},
  externalLink,
  "description": ${t('description')},
  "shortDescription": ${t('shortDescription')},
  "images": images[] ${imageProjection}
`;

const localizedJournalDetailProjection = `
  _id,
  ${localizedJournalListProjection},
  "collaborators": ${joinReferencedNames('collaborators')},
  "photography": ${joinReferencedNames('photography')}
`;

const categorySlug = `coalesce(category->slug.current, category)`;
const categorySection = `category->section`;

const inSection = `(
  ${categorySection} == $section
  || (
    !defined(${categorySection})
    && ${categorySlug} in $fallbackCategories
  )
)`;

export const journalsBySectionQuery = `*[
  ${validJournalFilter}
  && ${inSection}
] | order(orderRank asc, title.en asc) {
  ${localizedJournalListProjection}
}`;

export const journalBySlugQuery = `*[${validJournalFilter} && ${matchesSlug}][0] {
  ${localizedJournalDetailProjection},
  "relatedJournals": relatedJournals[]->{
    ${localizedJournalCardProjection}
  }
}`;

export const relatedJournalsQuery = `*[
  ${validJournalFilter}
  && !${matchesSlug}
  && !(slug.current in $excludeSlugs)
  && !(slugEs.current in $excludeSlugs)
] {
  ${localizedJournalCardProjection},
  orderRank,
  "score": select(${categorySlug} == $category => 2, 0)
    + select(year == $year => 1, 0)
}
| order(score desc, orderRank asc)
[0...$limit]`;

export const journalSlugsBySectionQuery = `*[
  ${validJournalFilter}
  && ${inSection}
] {
  "slug": ${localizedSlug}
}`;

export type JournalsQueryParams = {
  language: Locale;
  defaultLanguage: Locale;
  section?: JournalSection;
  fallbackCategories?: string[];
  categories?: string[];
};

export type { JournalCard, JournalEntry };
