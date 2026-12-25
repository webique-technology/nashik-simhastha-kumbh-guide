import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/Reveal';
import { GhatCard } from '@/components/Cards';
import { getGhats } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { itemListSchema } from '@/lib/schema';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export const revalidate = 600;

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.ghats.metaTitle'),
    description: t('pages.ghats.metaDescription'),
    path: '/ghats',
    locale,
  });
}

export default async function GhatsPage() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const items = await getGhats(locale);
  return (
    <>
      <JsonLd
        data={itemListSchema(
          t('pages.ghats.schemaName'),
          items.map((g) => ({ name: g.name, path: `/ghats/${g.slug}` }))
        )}
      />
      <PageHero
        eyebrow={t('pages.ghats.eyebrow')}
        title={t('pages.ghats.title')}
        intro={t('pages.ghats.intro')}
        image="/images/ghats/ramkund.jpg"
        imageAlt={t('pages.ghats.imageAlt')}
        crumbs={[{ name: t('pages.ghats.crumb'), path: '/ghats' }]}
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
