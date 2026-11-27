import { defineField, defineType, type Rule } from 'sanity';

import { defaultLanguage, supportedLanguages } from '../../lib/i18n';

/**
 * Translated text lives inside the entry as `{ en, es }`. English is the
 * required base; other languages are optional and fall back to English on the site.
 */
const languageFields = (type: 'string' | 'text') =>
  supportedLanguages.map((language) =>
    defineField({
      name: language.id,
      title: language.title,
      type,
      ...(type === 'text' ? { rows: 4 } : {}),
      description:
        language.id === defaultLanguage ? undefined : 'Leave empty to show the English text.',
    }),
  );

export const localeString = defineType({
  name: 'localeString',
  title: 'Translated string',
  type: 'object',
  options: { columns: 2 },
  fields: languageFields('string'),
});

export const localeText = defineType({
  name: 'localeText',
  title: 'Translated text',
  type: 'object',
  fields: languageFields('text'),
});

/** Validation for a translated field whose English value is required. */
export const requireEnglish = (rule: Rule) =>
  rule.custom((value?: Record<string, string | undefined>) =>
    value?.[defaultLanguage]?.trim() ? true : 'English is required',
  );
