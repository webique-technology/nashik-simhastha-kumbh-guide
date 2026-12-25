import { LOCALE_META, normalizeLocale } from './i18n';

export function formatDate(iso, locale = 'en') {
  const safe = normalizeLocale(locale);
  const dateLocale = LOCALE_META[safe]?.dateLocale || 'en-IN';
  return new Date(`${iso}T00:00:00+05:30`).toLocaleDateString(dateLocale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatPrice(amount, locale = 'en') {
  const safe = normalizeLocale(locale);
  const numLocale = LOCALE_META[safe]?.dateLocale || 'en-IN';
  return Number(amount).toLocaleString(numLocale);
}
