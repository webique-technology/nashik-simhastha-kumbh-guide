import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/Reveal';
import { AttractionCard } from '@/components/Cards';
import { getAttractions } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { itemListSchema } from '@/lib/schema';

export const revalidate = 600;

export const metadata = buildMetadata({
  title: 'Nashik Attractions: Temples, Treks, Forts & Hill Stations',
  description:
    "Explore Nashik's timeless attractions near the Kumbh Mela grounds: Trimbakeshwar, Ramkund, Kalaram Mandir, Tapovan, Kalsubai trek, Bhandardara and more.",
  path: '/attractions',
});

export default async function AttractionsPage() {
  const items = await getAttractions();
  return (
    <>
      <JsonLd data={itemListSchema('Nashik attractions', items.map((a) => ({ name: a.name, path: `/attractions/${a.slug}` })))} />
      <PageHero
        eyebrow="Beyond the Mela"
        title="Nashik's Timeless Attractions"
        intro="Sacred temples, hidden ghats, hill stations and forts, all within a drive of the Mela grounds."
        image="/images/attractions/trimbakeshwar-temple.jpg"
        imageAlt="Temple and heritage architecture in Nashik"
        crumbs={[{ name: 'Attractions', path: '/attractions' }]}
      />
      <section className="section section--cream">
        <div className="container grid grid--3">
          {items.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.08}>
              <AttractionCard item={a} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
