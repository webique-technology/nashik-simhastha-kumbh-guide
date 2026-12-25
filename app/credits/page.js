import PageHero from '@/components/PageHero';
import SmartImage from '@/components/SmartImage';
import { SectionShell } from '@/components/Content';
import credits from '@/data/image-credits.json';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.credits.metaTitle'),
    description: t('pages.credits.metaDescription'),
    path: '/credits',
    locale,
  });
}

export default function CreditsPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.credits;
  const items = Object.entries(credits).sort(([a], [b]) => a.localeCompare(b));

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        crumbs={[{ name: p.crumb, path: '/credits' }]}
      />
      <SectionShell tone="cream">
        <div className="credit-list">
          {items.map(([src, c]) => (
            <div className="credit" key={src}>
              <SmartImage src={src} alt={c.title.replace(/^File:/, '')} ratio="1 / 1" sizes="96px" />
              <div>
                <strong>{c.title.replace(/^File:/, '').replace(/\.[a-z]+$/i, '')}</strong>
                <div>{p.byPrefix} {c.author}</div>
                <div>
                  {c.license} ·{' '}
                  <a href={c.source} target="_blank" rel="noopener noreferrer">
                    {p.sourceLink}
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
