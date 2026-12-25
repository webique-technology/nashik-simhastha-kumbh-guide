import Link from 'next/link';
import PageHero from '@/components/PageHero';
import SearchBar from '@/components/SearchBar';
import { AttractionCard, GhatCard, ListingCard } from '@/components/Cards';
import { searchAll } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.search.metaTitle'),
    description: t('pages.search.metaDescription'),
    path: '/search',
    noindex: true,
    locale,
  });
}

export const dynamic = 'force-dynamic';

export default async function SearchPage({ searchParams }) {
  const resolved = await searchParams;
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const q = (resolved?.q || '').toString();
  const { listings, attractions, ghats } = await searchAll(q, locale);
  const total = listings.length + attractions.length + ghats.length;

  return (
    <>
      <PageHero
        eyebrow={t('pages.search.eyebrow')}
        title={q ? t('pages.search.resultsFor', { q }) : t('pages.search.titleDefault')}
        crumbs={[{ name: t('pages.search.crumb'), path: '/search' }]}
      >
        <div className="search-hero">
          <SearchBar />
        </div>
      </PageHero>
      <section className="section section--cream">
        <div className="container">
          {q && total === 0 && (
            <p className="muted-p">
              {t('pages.search.noResults')}{' '}
              <Link href="/services">{t('pages.search.browseAll')}</Link>.
            </p>
          )}
          {listings.length > 0 && (
            <>
              <h2 className="h3">{t('pages.search.services')}</h2>
              <div className="grid grid--3">
                {listings.map((l) => (
                  <ListingCard key={l.slug} item={l} categoryName={t('pages.search.serviceLabel')} />
                ))}
              </div>
            </>
          )}
          {attractions.length > 0 && (
            <>
              <h2 className="h3 mt">{t('pages.search.attractions')}</h2>
              <div className="grid grid--3">
                {attractions.map((a) => (
                  <AttractionCard key={a.slug} item={a} />
                ))}
              </div>
            </>
          )}
          {ghats.length > 0 && (
            <>
              <h2 className="h3 mt">{t('pages.search.ghats')}</h2>
              <div className="grid grid--2">
                {ghats.map((g) => (
                  <GhatCard key={g.slug} item={g} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
