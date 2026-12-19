import { SITE } from './site';

export function absoluteUrl(path = '/') {
  return `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * One helper for every page's <head>: title, description, canonical,
 * Open Graph, Twitter card and robots.
 */
export function buildMetadata({
  title,
  description,
  path = '/',
  image,
  noindex = false,
  absoluteTitle = false,
  type = 'website',
}) {
  const url = absoluteUrl(path);
  const ogImage = image ? (image.startsWith('http') ? image : absoluteUrl(image)) : absoluteUrl('/opengraph-image');
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.shortName}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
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
}
