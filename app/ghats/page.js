import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/Reveal';
import { GhatCard } from '@/components/Cards';
import { getGhats } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { itemListSchema } from '@/lib/schema';

export const revalidate = 600;

export const metadata = buildMetadata({
  title: 'Pooja Ghats in Nashik: Ramkund, Kapila, Tapovan & More',
  description:
    'Guide to the sacred pooja ghats of the Godavari at Nashik Kumbh Mela 2027: Ramkund, Ganga Ghat, Goda Park, Kapila, Ram, Tapovan, Sita and more, with directions.',
  path: '/ghats',
});

export default async function GhatsPage() {
  const items = await getGhats();
  return (
    <>
      <JsonLd data={itemListSchema('Pooja ghats in Nashik', items.map((g) => ({ name: g.name, path: `/ghats/${g.slug}` })))} />
      <PageHero
        eyebrow="Sacred Bathing Destinations"
        title="Pooja Ghats at Nashik Kumbh Mela"
        intro="The holiest ghats of the Godavari where pilgrims gather for sacred snan, rituals and ceremonies during the Simhastha Kumbh Mela."
        image="/images/ghats/ramkund.jpg"
        imageAlt="Pilgrim ghat by the river during Kumbh Mela"
        crumbs={[{ name: 'Pooja Ghats', path: '/ghats' }]}
      />
      <section className="section section--cream">
        <div className="container grid grid--2">
          {items.map((g, i) => (
            <Reveal key={g.slug} delay={(i % 2) * 0.08}>
              <GhatCard item={g} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
