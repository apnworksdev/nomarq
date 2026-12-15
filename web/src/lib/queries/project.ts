import {
  localizedProjectCardProjection,
  localizedProjectDetailProjection,
  localizedProjectListProjection,
  matchesSlug,
  validProjectFilter,
} from './localized';

export const projectsQuery = `*[${validProjectFilter}] | order(orderRank asc, title.en asc) {
  ${localizedProjectListProjection}
}`;

export const projectBySlugQuery = `*[${validProjectFilter} && ${matchesSlug}][0] {
  ${localizedProjectDetailProjection},
  "relatedProjects": relatedProjects[]->{
    ${localizedProjectCardProjection}
  }
}`;

export const relatedProjectsQuery = `*[
  ${validProjectFilter}
  && !${matchesSlug}
  && !(slug.current in $excludeSlugs)
  && !(slugEs.current in $excludeSlugs)
] {
  ${localizedProjectCardProjection},
  orderRank,
  "score": count(use[]._ref[@ in $useIds])
    // Compare English country names so both languages score the same.
    + select(location.country.full.en == *[_type == "project" && ${matchesSlug}][0].location.country.full.en => 2, 0)
    + select(location.place == $place => 1, 0)
}
| order(score desc, orderRank asc)
[0...$limit]`;

export const projectSlugsQuery = `*[${validProjectFilter}] {
  "slug": slug.current,
  "slugEs": slugEs.current
}`;

/** Projects that have at least one deeper section with images (for /priv static paths). */
export const projectPrivSlugsQuery = `*[
  ${validProjectFilter} &&
  count(deeperSections[defined(name.en) && count(images[defined(image.asset)]) > 0]) > 0
] {
  "slug": slug.current,
  "slugEs": slugEs.current
}`;
