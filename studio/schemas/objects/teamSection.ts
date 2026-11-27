import { defineField, defineType } from 'sanity';

import { requireEnglish } from './locale';

export default defineType({
  name: 'teamSection',
  title: 'Area',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Area',
      type: 'localeString',
      validation: requireEnglish,
    }),
    defineField({
      name: 'members',
      title: 'People',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'person' }] }],
      validation: (Rule) => Rule.min(1),
    }),
  ],
  preview: {
    select: {
      title: 'title.en',
      members: 'members',
    },
    prepare({ title, members }) {
      const count = members?.length ?? 0;

      return {
        title,
        subtitle: `${count} ${count === 1 ? 'person' : 'people'}`,
      };
    },
  },
});
