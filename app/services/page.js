import Link from 'next/link';
import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import Icon from '@/components/Icon';
import TiltCard from '@/components/TiltCard';
import { getGroupsWithCategories } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { itemListSchema } from '@/lib/schema';

export const revalidate = 600;

export const metadata = buildMetadata({
  title: 'Services for Nashik Kumbh Mela 2027: Hotels, Pandits, Travel & More',
  description:
    'All services for Nashik Kumbh Mela 2027 in one place: hotels, lodges, resorts, tents, restaurants, pandits, astrologers, tour and travels, car and bike rental, and hospitals.',
  path: '/services',
});

export default async function ServicesPage() {
  const groups = await getGroupsWithCategories();
  const all = groups.flatMap((g) => g.categories);

  return (
    <>
      <JsonLd data={itemListSchema('Nashik Kumbh Mela services', all.map((c) => ({ name: c.name, path: `/services/${c.slug}` })))} />
      <PageHero
        eyebrow="Plan Your Visit"
        title="All Services for Nashik Kumbh Mela 2027"
        intro="Choose a group, then pick the service you need. Every category has verified listings you can call or message directly."
        image="/images/categories/hotel.jpg"
        imageAlt="Service and accommodation listings for Kumbh Mela visitors"
        crumbs={[{ name: 'Services', path: '/services' }]}
      />
      <section className="section section--white">
        <div className="container groups">
          {groups.map((g) => (
            <section
              key={g.id}
              className="group"
              style={{ '--g-bg': g.theme.bg, '--g-border': g.theme.border, '--g-ink': g.theme.ink, '--g-solid': g.theme.solid, '--g-tile': g.theme.tile }}
            >
              <header className="group__head">
                <span className="group__num">{g.num}</span>
                <div className="group__titles">
                  <h2>{g.title}</h2>
                  <p>{g.desc}</p>
                </div>
                <span className="group__count">{g.categories.length} services</span>
              </header>
              <div className="group__items">
                {g.categories.map((c) => (
                  <TiltCard key={c.slug} className="tilt" max={6}>
                    <Link href={`/services/${c.slug}`} className="svc">
                      <span className="svc__icon"><Icon name={c.icon} size={28} /></span>
                      <span className="svc__text">
                        <span className="svc__name">{c.name}</span>
                        <span className="svc__note">{c.description}</span>
                        <span className="svc__more">Browse listings →</span>
                      </span>
                    </Link>
                  </TiltCard>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
