import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'collaborator',
  title: 'Collaborator',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'nameEs',
      title: 'Name (Spanish, optional)',
      description: 'Only if the name is translated (e.g. an institution). Leave empty to use the name above.',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'nameEs',
    },
  },
});
