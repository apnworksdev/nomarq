import { defaultLocale, type Locale } from './i18n';

export function resolvePageLocale(pathname: string): Locale {
  if (pathname === '/es' || pathname.startsWith('/es/')) {
    return 'es';
  }

  return defaultLocale;
}
