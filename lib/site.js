import { DEFAULT_LOCALE } from './i18n';
import { createTranslator, getDictionary } from './dictionary';

const BASE_SITE = {
  name: 'Nashik Kumbh Mela Guide',
  shortName: 'Nashik Kumbh Guide',
  tagline: 'Pilgrim Information Portal',
  year: 2027,
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  description:
    'Plan your Nashik Kumbh Mela 2027 pilgrimage: Amrit Snan dates, verified hotels, pandits, pooja ghats, attractions, travel routes, parking, safety tips and free QR safety bands.',
  phone: process.env.NEXT_PUBLIC_PHONE || '+91 00000 00000',
  email: process.env.NEXT_PUBLIC_EMAIL || 'hello@example.com',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '910000000000',
  address: process.env.NEXT_PUBLIC_ADDRESS || 'Nashik, Maharashtra, India',
  locale: 'en_IN',
};

export const SITE = BASE_SITE;

/** Set your real profile URLs in .env (NEXT_PUBLIC_FACEBOOK etc). Empty ones are hidden. */
export const SOCIALS = [
  { name: 'Facebook', icon: 'facebook', href: process.env.NEXT_PUBLIC_FACEBOOK || 'https://facebook.com' },
  { name: 'Instagram', icon: 'instagram', href: process.env.NEXT_PUBLIC_INSTAGRAM || 'https://instagram.com' },
  { name: 'YouTube', icon: 'youtube', href: process.env.NEXT_PUBLIC_YOUTUBE || 'https://youtube.com' },
  { name: 'X', icon: 'x', href: process.env.NEXT_PUBLIC_X || 'https://x.com' },
  { name: 'LinkedIn', icon: 'linkedin', href: process.env.NEXT_PUBLIC_LINKEDIN || 'https://linkedin.com' },
].filter((s) => s.href);

export const HELPLINES = [
  { id: 'national', label: 'National Emergency', number: '112', note: 'Police, fire and medical, 24×7' },
  { id: 'ambulance', label: 'Ambulance', number: '108', note: 'Free emergency ambulance' },
  { id: 'police', label: 'Police', number: '100', note: 'Nashik city police control room' },
  { id: 'fire', label: 'Fire Brigade', number: '101', note: 'Fire and rescue' },
  { id: 'tourist', label: 'Tourist Helpline', number: '1363', note: 'Ministry of Tourism, multilingual' },
  { id: 'women', label: 'Women Helpline', number: '1091', note: 'Women in distress' },
  { id: 'child', label: 'Child Helpline', number: '1098', note: 'Lost or distressed children' },
  { id: 'disaster', label: 'Disaster Management', number: '1077', note: 'District control room' },
  { id: 'railway', label: 'Railway Enquiry', number: '139', note: 'Train status and help' },
  { id: 'senior', label: 'Senior Citizen Helpline', number: '14567', note: 'Elder line, 8 AM to 8 PM' },
];

export const NAV = [
  { key: 'home', label: 'Home', href: '/' },
  {
    key: 'aboutKumbh',
    label: 'About Kumbh',
    href: '/about-kumbh',
    children: [
      { key: 'festivalOverview', label: 'Festival Overview', href: '/about-kumbh' },
      { key: 'whatIsKumbh', label: 'What is Kumbh Mela?', href: '/what-is-kumbh-mela' },
      { key: 'history', label: 'History of Kumbh', href: '/history' },
      { key: 'dates', label: 'Kumbh Mela Dates', href: '/kumbh-mela-dates' },
      { key: 'amritSnan', label: 'What is Amrit Snan?', href: '/amrit-snan' },
      { key: 'akhadas', label: 'Akhadas', href: '/akhadas' },
    ],
  },
  {
    key: 'exploreNashik',
    label: 'Explore Nashik',
    href: '/attractions',
    children: [
      { key: 'whereToStay', label: 'Where to Stay', href: '/where-to-stay' },
      { key: 'attractions', label: 'Attractions of Nashik', href: '/attractions' },
      { key: 'localServices', label: 'Local Services', href: '/local-services' },
      { key: 'entertainment', label: 'Entertainment in Nashik', href: '/entertainment' },
    ],
  },
  {
    key: 'planVisit',
    label: 'Plan Your Visit',
    href: '/quick-guide',
    children: [
      { key: 'quickGuide', label: 'Quick Guide', href: '/quick-guide' },
      { key: 'howToReach', label: 'How to Reach Nashik', href: '/how-to-reach' },
      { key: 'ghats', label: 'Pooja Ghats', href: '/ghats' },
      { key: 'parking', label: 'Kumbh Parking', href: '/kumbh-parking' },
      { key: 'emergency', label: 'Safety Tips & Emergency', href: '/emergency' },
      { key: 'services', label: 'Find Stays', href: '/services' },
      { key: 'blog', label: 'Blog', href: '/blog' },
    ],
  },
  { key: 'qrBand', label: 'Request a QR Band', href: '/request-qr-band' },
  { key: 'contact', label: 'Contact', href: '/contact' },
];

export const FOOTER_LINKS = {
  quick: [
    { key: 'aboutUs', label: 'About Us', href: '/about-us' },
    { key: 'blog', label: 'Blog', href: '/blog' },
    { key: 'faq', label: 'FAQ', href: '/faq' },
    { key: 'quickGuide', label: 'Quick Guide', href: '/quick-guide' },
    { key: 'whereToStay', label: 'Where to Stay', href: '/where-to-stay' },
    { key: 'attractions', label: 'Attractions of Nashik', href: '/attractions' },
    { key: 'localServices', label: 'Local Services', href: '/local-services' },
    { key: 'entertainment', label: 'Entertainment in Nashik', href: '/entertainment' },
    { key: 'contactHelp', label: 'Contact & Help', href: '/contact' },
  ],
  pilgrimage: [
    { key: 'history', label: 'History of Kumbh', href: '/history' },
    { key: 'dates', label: 'Kumbh Mela Dates', href: '/kumbh-mela-dates' },
    { key: 'amritSnan', label: 'What is Amrit Snan?', href: '/amrit-snan' },
    { key: 'ghats', label: 'Pooja Ghats', href: '/ghats' },
    { key: 'parking', label: 'Kumbh Parking', href: '/kumbh-parking' },
    { key: 'akhadas', label: 'Akhadas', href: '/akhadas' },
    { key: 'howToReach', label: 'How to Reach Nashik', href: '/how-to-reach' },
    { key: 'emergency', label: 'Emergency Contacts', href: '/emergency' },
    { key: 'qrBand', label: 'Request a QR Band', href: '/request-qr-band' },
  ],
  legal: [
    { key: 'privacy', label: 'Privacy Policy', href: '/privacy' },
    { key: 'terms', label: 'Terms of Use', href: '/terms' },
    { key: 'credits', label: 'Photo Credits', href: '/credits' },
    { key: 'sitemap', label: 'Sitemap', href: '/sitemap.xml' },
  ],
};

export function getSite(locale = DEFAULT_LOCALE) {
  const t = createTranslator(getDictionary(locale));
  return {
    ...BASE_SITE,
    name: t('site.name'),
    shortName: t('site.shortName'),
    tagline: t('site.tagline'),
    description: t('site.description'),
    address: process.env.NEXT_PUBLIC_ADDRESS || t('site.address'),
    locale: t('site.ogLocale'),
  };
}

export function getNav(locale = DEFAULT_LOCALE) {
  const t = createTranslator(getDictionary(locale));
  return NAV.map((item) => ({
    ...item,
    label: t(`nav.${item.key}`),
    children: item.children?.map((c) => ({
      ...c,
      label: t(`nav.${c.key}`),
    })),
  }));
}

export function getFooterLinks(locale = DEFAULT_LOCALE) {
  const t = createTranslator(getDictionary(locale));
  return {
    quick: FOOTER_LINKS.quick.map((l) => ({ ...l, label: t(`footer.links.${l.key}`) })),
    pilgrimage: FOOTER_LINKS.pilgrimage.map((l) => ({ ...l, label: t(`footer.links.${l.key}`) })),
    legal: FOOTER_LINKS.legal.map((l) => ({ ...l, label: t(`footer.links.${l.key}`) })),
  };
}

export function getHelplines(locale = DEFAULT_LOCALE) {
  const t = createTranslator(getDictionary(locale));
  return HELPLINES.map((h) => ({
    ...h,
    label: t(`helplines.${h.id}.label`),
    note: t(`helplines.${h.id}.note`),
  }));
}
