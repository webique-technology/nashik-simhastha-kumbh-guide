import { getSite } from './site';
import { absoluteUrl } from './seo';
import { LOCALE_META, normalizeLocale } from './i18n';
import { createTranslator, getDictionary } from './dictionary';

function normalizeDescription(desc, fallback = '') {
  if (Array.isArray(desc)) return desc.filter(Boolean).join(' ');
  return typeof desc === 'string' && desc.trim() ? desc : fallback;
}

export const organizationSchema = (locale = 'en') => {
  const site = getSite(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: site.url,
    logo: absoluteUrl('/icon.svg'),
    email: site.email,
    telephone: site.phone,
  };
};

export const websiteSchema = (locale = 'en') => {
  const activeLocale = normalizeLocale(locale);
  const site = getSite(activeLocale);
  const meta = LOCALE_META[activeLocale] || LOCALE_META.en;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    inLanguage: meta.htmlLang,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${site.url}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
};

export const breadcrumbSchema = (items, locale = 'en') => {
  const dict = getDictionary(locale);
  const t = createTranslator(dict);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.path === '/' && item.name === 'Home' ? t('common.home') : item.name,
      item: absoluteUrl(item.path),
    })),
  };
};

export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

export const itemListSchema = (name, items) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    url: absoluteUrl(item.path),
  })),
});

export const kumbhEventSchema = (dates, locale = 'en') => {
  const site = getSite(locale);
  const dict = getDictionary(locale);
  const t = createTranslator(dict);
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: t('schema.kumbhEventName'),
    startDate: dates[0]?.start,
    endDate: dates[dates.length - 1]?.end || dates[dates.length - 1]?.start,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: t('schema.eventLocationName'),
      address: {
        '@type': 'PostalAddress',
        addressLocality: t('schema.nashik'),
        addressRegion: t('schema.maharashtra'),
        addressCountry: 'IN',
      },
    },
    description: site.description,
    url: absoluteUrl('/amrit-snan'),
  };
};

export const localBusinessSchema = (item, cat, locale = 'en') => {
  const primaryImage = Array.isArray(item.image) ? item.image[0] : item.image;
  const digits = (item.phone || '').replace(/[^0-9+]/g, '');
  const hasPhone = digits.length >= 8;
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: item.name,
    description: normalizeDescription(item.description, item.summary),
    image: primaryImage ? absoluteUrl(primaryImage) : undefined,
    url: absoluteUrl(`/services/${cat.slug}/${item.slug}`),
    telephone: hasPhone ? digits : undefined,
    address: {
      '@type': 'PostalAddress',
      addressLocality: item.area,
      addressRegion: locale === 'en' ? 'Maharashtra' : createTranslator(getDictionary(locale))('schema.maharashtra'),
      addressCountry: 'IN',
      streetAddress: item.address,
    },
    priceRange: item.priceFrom ? `From INR ${item.priceFrom}` : undefined,
  };
};
