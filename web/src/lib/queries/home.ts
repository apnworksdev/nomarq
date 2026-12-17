import type { Locale } from '../i18n';
import type { HomeDocument } from '../home';
import { localizedLocationProjection, localizedSlug, t } from './localized';
import { imageProjection } from './shared';

const localizedHomeProjectProjection = `
  "title": ${t('title')},
  "slug": ${localizedSlug},
  "shortDescription": ${t('shortDescription')},
  ${localizedLocationProjection},
  "selected": coalesce(selected, true),
  mobileTextColor,
  "images": images[] ${imageProjection}
`;

const localizedHomeJournalProjection = `
  "title": ${t('title')},
  "slug": ${localizedSlug},
  "category": select(defined(category->slug.current) => category->slug.current, category),
  "categorySection": category->section,
  "categoryLabel": select(
    $language == "es" => coalesce(category->titleEs, category->titleEn),
    coalesce(category->titleEn, category->titleEs)
  ),
  "shortDescription": ${t('shortDescription')},
  "description": ${t('description')},
  externalLink,
  "images": images[] ${imageProjection}
`;

const localizedProjectFromRef = `project->{${localizedHomeProjectProjection}}`;

const localizedJournalFromRef = `journal->{${localizedHomeJournalProjection}}`;

export const homeQuery = `*[_id == "home"][0] {
  sections[] {
    _key,
    sectionType,
    layout,
    startingColumn,
    verticalCount,
    horizontalCount,
    journalCount,
    "project": select(sectionType == "project" && defined(project._ref) => ${localizedProjectFromRef}),
    "journal": select(sectionType == "journal" && defined(journal._ref) => ${localizedJournalFromRef})
  }
}`;

export type HomeQueryParams = {
  language: Locale;
  defaultLanguage: Locale;
};

export type { HomeDocument };
