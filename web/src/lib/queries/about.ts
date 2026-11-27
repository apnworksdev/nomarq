import type { Locale } from '../i18n';
import type { AboutDocument } from '../about';
import { localizedSlug, t } from './localized';
import { imageProjection, sanityImageProjection } from './shared';

const journalEntryFields = `
  _id,
  "title": ${t('title')},
  "category": select(defined(category->slug.current) => category->slug.current, category),
  "categorySection": category->section,
  "categoryLabel": select(
    $language == "es" => coalesce(category->titleEs, category->titleEn),
    coalesce(category->titleEn, category->titleEs)
  ),
  year,
  "slug": ${localizedSlug},
  externalLink,
  "description": ${t('description')},
  "coverImage": images[0] ${imageProjection}
`;

export const aboutQuery = `*[_id == "about"][0] {
  videoUrl,
  contactImage ${sanityImageProjection},
  "studioDescription": ${t('studioDescription')},
  direction,
  email,
  phone,
  imageSwiper[] ${imageProjection},
  "recognitions": (recognitions[]-> { ${journalEntryFields} })[defined(title)],
  "initiatives": (initiatives[]-> { ${journalEntryFields} })[defined(title)],
  teamSections[] {
    "title": ${t('title')},
    members[]-> {
      name,
      positionEn,
      positionEs
    }
  }
}`;

export type AboutQueryParams = {
  language: Locale;
};

export type { AboutDocument };
