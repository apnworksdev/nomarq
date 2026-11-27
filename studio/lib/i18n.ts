/** Keep in sync with web/src/lib/i18n.ts. */
export const supportedLanguages = [
  { id: 'en', title: 'English' },
  { id: 'es', title: 'Español' },
] as const;

export type SanityLanguage = (typeof supportedLanguages)[number]['id'];

/** Required base language; other languages fall back to it on the website. */
export const defaultLanguage: SanityLanguage = 'en';
