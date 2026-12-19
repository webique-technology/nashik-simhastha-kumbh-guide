import PageHero from '@/components/PageHero';
import SmartImage from '@/components/SmartImage';
import { SectionShell } from '@/components/Content';
import credits from '@/data/image-credits.json';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Photo Credits',
  description: 'Authors and licences of the photographs used on this site.',
  path: '/credits',
});

export default function CreditsPage() {
  const items = Object.entries(credits).sort(([a], [b]) => a.localeCompare(b));
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Photo Credits"
        intro="Many photographs on this site come from Wikimedia Commons under Creative Commons licences. Thank you to the photographers below."
        crumbs={[{ name: 'Photo Credits', path: '/credits' }]}
      />
      <SectionShell tone="cream">
        <div className="credit-list">
          {items.map(([src, c]) => (
            <div className="credit" key={src}>
              <SmartImage src={src} alt={c.title.replace(/^File:/, '')} ratio="1 / 1" sizes="96px" />
              <div>
                <strong>{c.title.replace(/^File:/, '').replace(/\.[a-z]+$/i, '')}</strong>
                <div>By {c.author}</div>
                <div>
                  {c.license} ·{' '}
                  <a href={c.source} target="_blank" rel="noopener noreferrer">
                    Source
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
