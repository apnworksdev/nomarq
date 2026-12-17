import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';
import { defineField, defineType } from 'sanity';

import { localizedSlugFields } from '../fields/localizedSlug';
import { requireEnglish } from '../objects/locale';

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  groups: [
    { name: 'main', title: 'Main', default: true },
    { name: 'deeper', title: 'Deeper Level' },
  ],
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'project' }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'localeString',
      validation: requireEnglish,
      group: 'main',
    }),
    defineField({
      name: 'selected',
      title: 'Selected',
      description:
        'Selected projects appear in the home highlights (if linked), the grid, and the list. Unselected projects appear only in the list.',
      type: 'boolean',
      initialValue: true,
      group: 'main',
    }),
    ...localizedSlugFields({ group: 'main' }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'location',
      group: 'main',
    }),
    defineField({
      name: 'use',
      title: 'Use',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'use' }] }],
      group: 'main',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      description: 'e.g. 2021 or April 2026',
      type: 'string',
      group: 'main',
    }),
    defineField({
      name: 'collaborators',
      title: 'Collaborators',
      description: 'Pick from the Collaborators list, or create a new name inline.',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'collaborator' }] }],
      group: 'main',
    }),
    defineField({
      name: 'photography',
      title: 'Photography',
      description: 'Pick from the Photographers list, or create a new name inline.',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'photographer' }] }],
      group: 'main',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localeText',
      group: 'main',
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short description',
      description: 'Shown on the home page. Usually the first paragraph of the full description.',
      type: 'localeText',
      group: 'main',
    }),
    defineField({
      name: 'images',
      title: 'Images',
      description:
        'Shared by both languages. The first image is used for grids and home sections. Detail pages show up to 6 thumbnails at a time; clicking one brings it to the front.',
      type: 'array',
      of: [{ type: 'imageWithAlt' }],
      group: 'main',
    }),
    defineField({
      name: 'mobileTextColor',
      title: 'Mobile text colour',
      description:
        'Colour of the text over the cover photo on phones (project page and home). Automatic inverts the colours of the photo underneath.',
      type: 'string',
      options: {
        list: [
          { title: 'Automatic', value: 'auto' },
          { title: 'White', value: 'white' },
          { title: 'Black', value: 'black' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'auto',
      group: 'main',
    }),
    defineField({
      name: 'relatedProjects',
      title: 'Related projects',
      description:
        'Pick up to 3 related projects. Any empty slots are filled automatically from similar uses and location.',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'project' }],
        },
      ],
      validation: (Rule) => Rule.max(3),
      group: 'main',
    }),
    defineField({
      name: 'deeperSections',
      title: 'Deeper sections',
      description:
        'Sections, descriptions, and images for the priv page (/projects/[slug]/priv). The access form on the public project page links here.',
      type: 'array',
      of: [{ type: 'deeperSection' }],
      group: 'deeper',
    }),
  ],
  preview: {
    select: {
      title: 'title.en',
      selected: 'selected',
      year: 'year',
      locationPlace: 'location.place',
      locationCountryFull: 'location.country.full',
      locationCountryShort: 'location.country.short',
      media: 'images.0.image',
    },
    prepare({ title, selected, year, locationPlace, locationCountryFull, locationCountryShort, media }) {
      const location =
        locationPlace && locationCountryFull
          ? `${locationPlace} / ${locationCountryFull}`
          : locationPlace || locationCountryFull || locationCountryShort;
      const visibility = selected === false ? 'List only' : 'Grid + list';
      const subtitle = [visibility, year, location].filter(Boolean).join(' · ');

      return {
        title,
        subtitle: subtitle || undefined,
        media,
      };
    },
  },
});
