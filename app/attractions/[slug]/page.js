import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import { AttractionCard } from '@/components/Cards';
import { getAttraction, getAttractions } from '@/lib/api';
import { buildMetadata, absoluteUrl } from '@/lib/seo';

export const revalidate = 600;

export async function generateStaticParams() {
  const all = await getAttractions();
  return all.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const item = await getAttraction(params.slug);
  if (!item) return { title: 'Not found', robots: { index: false } };
  return buildMetadata({
    title: `${item.name}, Nashik: Guide, Distance & Directions`,
    description: item.summary,
    path: `/attractions/${item.slug}`,
    image: item.image && item.image.endsWith('.svg') ? undefined : item.image,
  });
}

export default async function AttractionPage({ params }) {
  const item = await getAttraction(params.slug);
  if (!item) notFound();
  const others = (await getAttractions()).filter((a) => a.slug !== item.slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: item.name,
    description: item.summary,
    image: item.image ? absoluteUrl(item.image) : undefined,
    url: absoluteUrl(`/attractions/${item.slug}`),
    touristType: 'Pilgrims',
    address: { '@type': 'PostalAddress', addressLocality: 'Nashik', addressRegion: 'Maharashtra', addressCountry: 'IN' },
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Attraction"
        title={item.name}
        intro={item.summary}
        image={item.image}
        imageAlt={item.name}
        crumbs={[
          { name: 'Attractions', path: '/attractions' },
          { name: item.name, path: `/attractions/${item.slug}` },
        ]}
      />
      <section className="section section--cream">
        <div className="container container--narrow">
          {item.distanceKm != null && <p className="pill mt">{item.distanceKm} km from Nashik</p>}
          {item.body.map((p, i) => (
            <p key={i} className="prose">{p}</p>
          ))}
          <div className="btn-row">
            <a
              className="btn btn--primary"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapsQuery || item.name)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions
            </a>
            <Link href="/services/tour-and-travels" className="btn btn--outline">Book a tour</Link>
          </div>
        </div>
      </section>
      <section className="section section--white">
        <div className="container">
          <h2 className="h3">More places to visit</h2>
          <div className="grid grid--3">
            {others.map((a) => (
              <AttractionCard key={a.slug} item={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
