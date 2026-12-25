import { SITE } from './site';
import { LOCALE_META, normalizeLocale } from './i18n';
import { getServerLocale } from './i18n-server';
import { createTranslator, getDictionary } from './dictionary';

export function absoluteUrl(path = '/') {
  return `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Normalize an image value (string or string[]) to a usable URL string or undefined.
 */
function pickOgImage(image) {
  const first = Array.isArray(image) ? image[0] : image;
  if (!first || typeof first !== 'string') return undefined;
  if (first.endsWith('.svg')) return undefined;
  return first.startsWith('http') ? first : absoluteUrl(first);
}

/**
 * One helper for every page's <head>: title, description, canonical,
 * Open Graph, Twitter card and robots. Clean URLs without locale prefixes.
 */
export function buildMetadata({
  title,
  description,
  path = '/',
  image,
  noindex = false,
  absoluteTitle = false,
  type = 'website',
  locale,
  keywords,
}) {
  const activeLocale = normalizeLocale(locale || getServerLocale());
  const dict = getDictionary(activeLocale);
  const t = createTranslator(dict);
  const meta = LOCALE_META[activeLocale] || LOCALE_META.en;
  const shortName = t('site.shortName');
  const siteName = t('site.name');
  const alternateLocale = Object.values(LOCALE_META)
    .filter((m) => m.code !== activeLocale)
    .map((m) => m.ogLocale);

  const url = absoluteUrl(path);
  const ogImage = pickOgImage(image) || absoluteUrl('/opengraph-image');
  const fullTitle = absoluteTitle ? title : `${title} | ${shortName}`;

  const result = {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName,
      locale: meta.ogLocale,
      alternateLocale,
      type,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };

  if (Array.isArray(keywords) && keywords.length > 0) {
    result.keywords = keywords;
  }

  return result;
}
