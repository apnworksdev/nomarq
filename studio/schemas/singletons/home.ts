import { defineField, defineType } from 'sanity';

import { legacyOrderRankField } from '../fields/legacyOrderRank';

export default defineType({
  name: 'home',
  title: 'Home',
  type: 'document',
  fields: [
    legacyOrderRankField,
    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      of: [{ type: 'homeSection' }],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Home',
      };
    },
  },
});
