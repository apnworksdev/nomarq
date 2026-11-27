import { defineField, type SlugIsUniqueValidator } from 'sanity';

/** A slug must be unique across both the shared slug and the Spanish override. */
const isUniqueAcrossLanguages: SlugIsUniqueValidator = async (slug, context) => {
  if (!slug) {
    return true;
  }

  const { document, getClient } = context;
  const client = getClient({ apiVersion: '2024-01-01' });
  const id = document?._id.replace(/^drafts\./, '');

  const query = `!defined(*[
    _type == $type &&
    (slug.current == $slug || slugEs.current == $slug) &&
    !(_id in [$draft, $published])
  ][0]._id)`;

  return client.fetch<boolean>(query, {
    type: document?._type,
    slug,
    draft: `drafts.${id}`,
    published: id,
  });
};

type LocalizedSlugFieldOptions = {
  group?: string;
};

const slugOptions = {
  source: 'title.en',
  maxLength: 96,
  isUnique: isUniqueAcrossLanguages,
};

/** Shared URL slug plus an optional Spanish override. */
export const localizedSlugFields = (options: LocalizedSlugFieldOptions = {}) => [
  defineField({
    name: 'slug',
    title: 'Slug',
    type: 'slug',
    description: 'URL slug, used in both languages unless a Spanish slug is set below.',
    options: slugOptions,
    validation: (Rule) => Rule.required(),
    group: options.group,
  }),
  defineField({
    name: 'slugEs',
    title: 'Slug (Spanish, optional)',
    type: 'slug',
    description: 'Only if the Spanish URL should differ. Leave empty to use the slug above.',
    options: {
      ...slugOptions,
      source: 'title.es',
    },
    group: options.group,
  }),
];
