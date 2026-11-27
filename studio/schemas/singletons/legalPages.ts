import { defineField, defineType } from 'sanity';

export function createLegalPageType(name: string, title: string) {
  return defineType({
    name,
    title,
    type: 'document',
    fields: [
      defineField({
        name: 'body',
        title: 'Body (English)',
        description: 'Page content. Put headings inside the text — there is no separate title on the site.',
        type: 'blockContent',
      }),
      defineField({
        name: 'bodyEs',
        title: 'Body (Spanish, optional)',
        description: 'Shown on the Spanish page. Leave empty to show the English text.',
        type: 'blockContent',
      }),
    ],
    preview: {
      prepare() {
        return { title };
      },
    },
  });
}

export const privacyPolicy = createLegalPageType('privacyPolicy', 'Privacy Policy');
export const legalNotice = createLegalPageType('legalNotice', 'Legal Notice');
export const cookiesPolicy = createLegalPageType('cookiesPolicy', 'Cookies Policy');
