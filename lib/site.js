export const SITE = {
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

/** Set your real profile URLs in .env (NEXT_PUBLIC_FACEBOOK etc). Empty ones are hidden. */
export const SOCIALS = [
  { name: 'Facebook', icon: 'facebook', href: process.env.NEXT_PUBLIC_FACEBOOK || 'https://facebook.com' },
  { name: 'Instagram', icon: 'instagram', href: process.env.NEXT_PUBLIC_INSTAGRAM || 'https://instagram.com' },
  { name: 'YouTube', icon: 'youtube', href: process.env.NEXT_PUBLIC_YOUTUBE || 'https://youtube.com' },
  { name: 'X', icon: 'x', href: process.env.NEXT_PUBLIC_X || 'https://x.com' },
  { name: 'LinkedIn', icon: 'linkedin', href: process.env.NEXT_PUBLIC_LINKEDIN || 'https://linkedin.com' },
].filter((s) => s.href);

export const HELPLINES = [
  { label: 'National Emergency', number: '112', note: 'Police, fire and medical, 24×7' },
  { label: 'Ambulance', number: '108', note: 'Free emergency ambulance' },
  { label: 'Police', number: '100', note: 'Nashik city police control room' },
  { label: 'Fire Brigade', number: '101', note: 'Fire and rescue' },
  { label: 'Tourist Helpline', number: '1363', note: 'Ministry of Tourism, multilingual' },
  { label: 'Women Helpline', number: '1091', note: 'Women in distress' },
  { label: 'Child Helpline', number: '1098', note: 'Lost or distressed children' },
  { label: 'Disaster Management', number: '1077', note: 'District control room' },
  { label: 'Railway Enquiry', number: '139', note: 'Train status and help' },
  { label: 'Senior Citizen Helpline', number: '14567', note: 'Elder line, 8 AM to 8 PM' },
];

export const NAV = [
  { label: 'Home', href: '/' },
  {
    label: 'About Kumbh',
    href: '/about-kumbh',
    children: [
      { label: 'Festival Overview', href: '/about-kumbh' },
      { label: 'What is Kumbh Mela?', href: '/what-is-kumbh-mela' },
      { label: 'History of Kumbh', href: '/history' },
      { label: 'Kumbh Mela Dates', href: '/kumbh-mela-dates' },
      { label: 'What is Amrit Snan?', href: '/amrit-snan' },
      { label: 'Akhadas', href: '/akhadas' },
    ],
  },
  {
    label: 'Explore Nashik',
    href: '/attractions',
    children: [
      { label: 'Where to Stay', href: '/where-to-stay' },
      { label: 'Attractions of Nashik', href: '/attractions' },
      { label: 'Local Services', href: '/local-services' },
      { label: 'Entertainment in Nashik', href: '/entertainment' },
    ],
  },
  {
    label: 'Plan Your Visit',
    href: '/quick-guide',
    children: [
      { label: 'Quick Guide', href: '/quick-guide' },
      { label: 'How to Reach Nashik', href: '/how-to-reach' },
      { label: 'Pooja Ghats', href: '/ghats' },
      { label: 'Kumbh Parking', href: '/kumbh-parking' },
      { label: 'Safety Tips & Emergency', href: '/emergency' },
      { label: 'Find Stays', href: '/services' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  { label: 'Request a QR Band', href: '/request-qr-band' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_LINKS = {
  quick: [
    { label: 'About Us', href: '/about-us' },
    { label: 'Blog', href: '/blog' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Quick Guide', href: '/quick-guide' },
    { label: 'Where to Stay', href: '/where-to-stay' },
    { label: 'Attractions of Nashik', href: '/attractions' },
    { label: 'Local Services', href: '/local-services' },
    { label: 'Entertainment in Nashik', href: '/entertainment' },
    { label: 'Contact & Help', href: '/contact' },
  ],
  pilgrimage: [
    { label: 'History of Kumbh', href: '/history' },
    { label: 'Kumbh Mela Dates', href: '/kumbh-mela-dates' },
    { label: 'What is Amrit Snan?', href: '/amrit-snan' },
    { label: 'Pooja Ghats', href: '/ghats' },
    { label: 'Kumbh Parking', href: '/kumbh-parking' },
    { label: 'Akhadas', href: '/akhadas' },
    { label: 'How to Reach Nashik', href: '/how-to-reach' },
    { label: 'Emergency Contacts', href: '/emergency' },
    { label: 'Request a QR Band', href: '/request-qr-band' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Use', href: '/terms' },
    { label: 'Photo Credits', href: '/credits' },
    { label: 'Sitemap', href: '/sitemap.xml' },
  ],
};
