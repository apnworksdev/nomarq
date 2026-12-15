import type { Locale } from './i18n';
import { defaultLocale } from './i18n';
import {
  projectBySlugQuery,
  projectPrivSlugsQuery,
  projectSlugsQuery,
  type DeeperSection,
  type Project,
} from './queries';
import { sanity } from './sanity';

type ProjectSlugRow = {
  slug?: string | null;
  slugEs?: string | null;
};

export async function fetchProjectBySlug(slug: string, locale: Locale) {
  return sanity.fetch<Project | null>(projectBySlugQuery, {
    slug,
    language: locale,
    defaultLanguage: defaultLocale,
  });
}

function pathSlug(row: ProjectSlugRow, locale: Locale): string | null {
  const slug = locale === 'es' ? row.slugEs?.trim() || row.slug?.trim() : row.slug?.trim();
  return slug || null;
}

/** One static path per project, using the Spanish slug when that locale has one. */
export async function projectStaticPaths(locale: Locale, privOnly = false) {
  const query = privOnly ? projectPrivSlugsQuery : projectSlugsQuery;
  const rows = (await sanity.fetch<ProjectSlugRow[] | null>(query)) ?? [];
  const seen = new Set<string>();

  return rows.flatMap((row) => {
    const slug = pathSlug(row, locale);
    if (!slug || seen.has(slug)) {
      return [];
    }

    seen.add(slug);
    return [{ params: { slug } }];
  });
}

export function preparedDeeperSections(project: Project): DeeperSection[] {
  return (project.deeperSections ?? [])
    .map((section) => ({
      name: section.name?.trim() ?? '',
      description: section.description?.trim() ?? '',
      images: (section.images ?? []).filter((image) => image.image),
    }))
    .filter((section) => section.name && section.images.length > 0);
}
