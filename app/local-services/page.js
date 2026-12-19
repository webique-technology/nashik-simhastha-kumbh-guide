import PageHero from '@/components/PageHero';
import { CtaBand, LinkCards, SectionShell, TipList } from '@/components/Content';
import { getCategories } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';

export const revalidate = 600;

export const metadata = buildMetadata({
  title: 'Local Services in Nashik: Pandits, Tour & Travels, Car Rental, Hospitals',
  description:
    'Local services for Nashik Kumbh Mela 2027 pilgrims: pandits in Nashik and Trimbakeshwar, astrologers, tour and travels, car and bike rental, restaurants and hospitals.',
  path: '/local-services',
});

const SERVICE_SLUGS = [
  'pandit-in-nashik',
  'pandit-in-trimbakeshwar',
  'astrologer',
  'tour-and-travels',
  'car-rental',
  'bike-rental',
  'restaurant',
  'hospital',
];

export default async function LocalServicesPage() {
  const all = await getCategories();
  const cats = SERVICE_SLUGS.map((s) => all.find((c) => c.slug === s)).filter(Boolean);
  return (
    <>
      <PageHero
        eyebrow="Explore Nashik · Services"
        title="Local Services in Nashik"
        intro="Trusted pandits for your puja, reliable cabs, good food and medical help: everything a pilgrim family needs in one place."
        image="/images/categories/pandit.jpg"
        imageAlt="Hindu puja ritual"
        crumbs={[
          { name: 'Explore Nashik', path: '/attractions' },
          { name: 'Local Services', path: '/local-services' },
        ]}
        meta={['Pandits & pujas', 'Travel & rentals', 'Food', 'Hospitals']}
      />

      <SectionShell tone="cream" eyebrow="Browse services" title="What Do You Need?">
        <LinkCards
          cols={4}
          items={cats.map((c) => ({ title: c.name, text: c.description, href: `/services/${c.slug}`, image: c.image, icon: c.icon, cta: 'View listings' }))}
        />
      </SectionShell>

      <SectionShell tone="white" eyebrow="Pujas at Nashik & Trimbak" title="Popular Pujas and Rituals" narrow>
        <TipList
          icon="om"
          items={[
            { title: 'Narayan Nagbali:', text: 'a three-day ritual performed mainly at Trimbakeshwar for ancestors and family peace.' },
            { title: 'Kaal Sarp Dosh Puja:', text: 'performed at Trimbakeshwar to ease the effects of Kaal Sarp yoga.' },
            { title: 'Tripindi Shraddha:', text: 'shraddha for the peace of ancestors, done at Trimbakeshwar or the Godavari ghats.' },
            { title: 'Pind Daan and Asthi Visarjan:', text: 'at Ramkund and the Godavari ghats in Panchavati.' },
            { title: 'Rudrabhishek and Mahamrityunjaya Jaap:', text: 'Shiva pujas for health and protection.' },
            { title: 'Godavari Aarti and Deep Daan:', text: 'evening lamp offerings at the ghats.' },
          ]}
        />
      </SectionShell>

      <SectionShell tone="cream" eyebrow="Hire with confidence" title="Tips for Choosing a Service" narrow>
        <TipList
          items={[
            'Fix the dakshina or fare clearly before the service starts.',
            'For pujas at Trimbakeshwar, book in advance; dates around the Kumbh fill quickly.',
            'Ask cab drivers for vehicle permits and a written quote for multi-day hire.',
            'Save the number of a nearby hospital and pharmacy where you stay.',
            'Report overcharging or misconduct to us and to the local police.',
          ]}
        />
      </SectionShell>

      <CtaBand
        eyebrow="Pandit, driver, restaurant or clinic?"
        title="Get listed for Kumbh Mela 2027"
        text="Be found by pilgrims planning their visit to Nashik and Trimbakeshwar."
        image="/images/categories/tour.jpg"
        actions={[
          { label: 'List Your Business', href: '/contact?subject=Business%20Listing' },
          { label: 'All Services', href: '/services' },
        ]}
      />
    </>
  );
}
