import Link from 'next/link';
import PageHero from '@/components/PageHero';
import SearchBar from '@/components/SearchBar';
import { AttractionCard, GhatCard, ListingCard } from '@/components/Cards';
import { searchAll } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Search',
  description: 'Search hotels, pandits, ghats, attractions and services for Nashik Kumbh Mela 2027.',
  path: '/search',
  noindex: true,
});

export const dynamic = 'force-dynamic';

export default async function SearchPage({ searchParams }) {
  const q = (searchParams?.q || '').toString();
  const { listings, attractions, ghats } = await searchAll(q);
  const total = listings.length + attractions.length + ghats.length;

  return (
    <>
      <PageHero eyebrow="Search" title={q ? `Results for “${q}”` : 'Search the guide'} crumbs={[{ name: 'Search', path: '/search' }]}>
        <div className="search-hero">
          <SearchBar />
        </div>
      </PageHero>
      <section className="section section--cream">
        <div className="container">
          {q && total === 0 && (
            <p className="muted-p">
              No results found. Try a different word or <Link href="/services">browse all services</Link>.
            </p>
          )}
          {listings.length > 0 && (
            <>
              <h2 className="h3">Services</h2>
              <div className="grid grid--3">{listings.map((l) => <ListingCard key={l.slug} item={l} categoryName="Service" />)}</div>
            </>
          )}
          {attractions.length > 0 && (
            <>
              <h2 className="h3 mt">Attractions</h2>
              <div className="grid grid--3">{attractions.map((a) => <AttractionCard key={a.slug} item={a} />)}</div>
            </>
          )}
          {ghats.length > 0 && (
            <>
              <h2 className="h3 mt">Ghats</h2>
              <div className="grid grid--2">{ghats.map((g) => <GhatCard key={g.slug} item={g} />)}</div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
