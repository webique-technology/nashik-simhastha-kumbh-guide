import { SITE } from './site';
import { absoluteUrl } from './seo';

export const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  url: SITE.url,
  logo: absoluteUrl('/icon.svg'),
  email: SITE.email,
  telephone: SITE.phone,
});

export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: SITE.url,
  inLanguage: 'en-IN',
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE.url}/search?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
});

export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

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

export const kumbhEventSchema = (dates) => ({
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Nashik Simhastha Kumbh Mela 2027',
  startDate: dates[0]?.start,
  endDate: dates[dates.length - 1]?.end || dates[dates.length - 1]?.start,
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: 'Nashik and Trimbakeshwar, Maharashtra',
    address: { '@type': 'PostalAddress', addressLocality: 'Nashik', addressRegion: 'Maharashtra', addressCountry: 'IN' },
  },
  description: SITE.description,
  url: absoluteUrl('/amrit-snan'),
});
