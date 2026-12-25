import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/Reveal';
import { AttractionCard } from '@/components/Cards';
import { getAttractions } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { itemListSchema } from '@/lib/schema';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export const revalidate = 600;

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.attractions.metaTitle'),
    description: t('pages.attractions.metaDescription'),
    path: '/attractions',
    locale,
  });
}

export default async function AttractionsPage() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const items = await getAttractions(locale);
  return (
    <>
      <JsonLd
        data={itemListSchema(
          t('pages.attractions.schemaName'),
          items.map((a) => ({ name: a.name, path: `/attractions/${a.slug}` }))
        )}
      />
      <PageHero
        eyebrow={t('pages.attractions.eyebrow')}
        title={t('pages.attractions.title')}
        intro={t('pages.attractions.intro')}
        image="/images/attractions/trimbakeshwar-temple.jpg"
        imageAlt={t('pages.attractions.imageAlt')}
        crumbs={[{ name: t('pages.attractions.crumb'), path: '/attractions' }]}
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
