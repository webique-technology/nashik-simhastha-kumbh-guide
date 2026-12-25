import PageHero from '@/components/PageHero';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import Link from 'next/link';
import { CtaBand, FactGrid, SectionShell, Timeline, TipList } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.quickGuide.metaTitle'),
    description: t('pages.quickGuide.metaDescription'),
    path: '/quick-guide',
    locale,
  });
}

export default function QuickGuidePage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.quickGuide;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/ghats/goda-park-ghat.jpg"
        imageAlt={p.imageAlt}
        crumbs={[{ name: p.crumb, path: '/quick-guide' }]}
        meta={p.meta}
      />

      <section className="section section--cream section--tight">
        <div className="container">
          <FactGrid items={p.facts} />
        </div>
      </section>

      <SectionShell tone="white" eyebrow={p.essentialsEyebrow} title={p.essentialsTitle}>
        <div className="plan-grid">
          {p.essentials.map((e, i) => (
            <Reveal key={e.href} delay={(i % 4) * 0.05}>
              <Link href={e.href} className="plan-item">
                <span className="plan-item__icon">
                  <Icon name={e.icon} size={24} />
                </span>
                <span>
                  <strong>{e.title}</strong>
                  <span>{e.text}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell tone="cream" eyebrow={p.timelineEyebrow} title={p.timelineTitle} narrow>
        <Timeline items={p.timeline} />
      </SectionShell>

      <SectionShell tone="white" eyebrow={p.packingEyebrow} title={p.packingTitle} narrow>
        <div className="grid grid--2">
          <TipList items={p.packingLeft} />
          <TipList items={p.packingRight} />
        </div>
      </SectionShell>

      <CtaBand
        eyebrow={p.cta.eyebrow}
        title={p.cta.title}
        text={p.cta.text}
        image="/images/categories/hotel.jpg"
        actions={p.cta.actions}
      />
    </>
  );
}
