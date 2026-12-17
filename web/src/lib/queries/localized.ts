import { imageProjection } from './shared';

/**
 * Translated fields are stored as `{ en, es }`.
 * Read the requested language, falling back to English.
 */
export const t = (field: string) => `coalesce(${field}[$language], ${field}.en)`;

/** Slug for the requested language: Spanish override when set, otherwise shared. */
export const localizedSlug = `select($language == "es" && defined(slugEs.current) => slugEs.current, slug.current)`;

/** Match a URL slug against the shared slug or the Spanish override. */
export const matchesSlug = `(slug.current == $slug || slugEs.current == $slug)`;

export const localizedLocationProjection = `"location": location {
  place,
  country {
    "full": ${t('full')},
    "short": ${t('short')}
  }
}`;

/** Join referenced collaborator/photographer names (Spanish name when set). */
export function joinReferencedNames(field: string) {
  return `array::join(array::compact(${field}[]->{
    "name": select($language == "es" && defined(nameEs) => nameEs, name)
  }.name), ", ")`;
}

/** Published projects with real content. */
export const validProjectFilter = `_type == "project" && defined(slug.current) && defined(title.en) && count(images[defined(image.asset)]) > 0`;

export const localizedProjectCardProjection = `
  "title": ${t('title')},
  "slug": ${localizedSlug},
  ${localizedLocationProjection},
  "coverImage": images[defined(image.asset)][0] ${imageProjection}
`;

export const localizedProjectListProjection = `
  "title": ${t('title')},
  "slug": ${localizedSlug},
  "description": ${t('description')},
  "shortDescription": ${t('shortDescription')},
  ${localizedLocationProjection},
  "images": images[] ${imageProjection},
  "use": use[]->{
    titleEn,
    titleEs,
    "slug": slug.current
  },
  year,
  "selected": coalesce(selected, true)
`;

export const localizedProjectDetailProjection = `
  ${localizedProjectListProjection},
  mobileTextColor,
  "useRefIds": use[]._ref,
  "collaborators": ${joinReferencedNames('collaborators')},
  "photography": ${joinReferencedNames('photography')},
  "deeperSections": deeperSections[] {
    "name": ${t('name')},
    "description": ${t('description')},
    "images": images[] ${imageProjection}
  }
`;
