import { cookies } from 'next/headers';
import { DEFAULT_LOCALE, LANG_COOKIE, isValidLocale } from './i18n';

/**
 * Server-only helper to read the active locale from the kumbh_lang cookie.
 * Safely falls back to 'en' when absent or invalid, while letting Next.js
 * DYNAMIC_SERVER_USAGE propagate so cookie-based routes render dynamically.
 */
export function getServerLocale() {
  const store = cookies();
  const val = store.get(LANG_COOKIE)?.value;
  return isValidLocale(val) ? val : DEFAULT_LOCALE;
}
