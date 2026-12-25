import PageHero from '@/components/PageHero';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { Callout, CtaBand, FactGrid, SectionShell, TipList } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.howToReach.metaTitle'),
    description: t('pages.howToReach.metaDescription'),
    path: '/how-to-reach',
    locale,
  });
}

export default function HowToReachPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.howToReach;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/pages/highway.jpg"
        imageAlt={p.imageAlt}
        crumbs={[
          { name: p.parentCrumb, path: '/quick-guide' },
          { name: p.crumb, path: '/how-to-reach' },
        ]}
        meta={p.meta}
      />

      <section className="section section--cream section--tight">
        <div className="container">
          <FactGrid items={p.facts} />
        </div>
      </section>

      <SectionShell tone="white" eyebrow={p.modesEyebrow} title={p.modesTitle}>
        <div className="grid grid--2">
          {p.modes.map((m, i) => (
            <Reveal key={m.title} delay={(i % 2) * 0.08}>
              <article className="mode">
                <span className="mode__icon">
                  <Icon name={m.icon} size={30} />
                </span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <ul>
                  {m.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell tone="cream" eyebrow={p.routesEyebrow} title={p.routesTitle} text={p.routesText}>
        <div className="grid grid--3">
          {p.routes.map((r, i) => (
            <Reveal key={r.city} delay={(i % 3) * 0.06}>
              <article className="route">
                <div className="route__head">
                  <h3 className="route__city">{r.city}</h3>
                  <span className="route__km">{r.km}</span>
                </div>
                <dl>
                  <div>
                    <dt><Icon name="car" size={15} /> {p.roadLabel}</dt>
                    <dd>{r.road}</dd>
                  </div>
                  <div>
                    <dt><Icon name="train" size={15} /> {p.railLabel}</dt>
                    <dd>{r.rail}</dd>
                  </div>
                  <div>
                    <dt><Icon name="bus" size={15} /> {p.busLabel}</dt>
                    <dd>{r.bus}</dd>
                  </div>
                </dl>
                <a
                  className="btn btn--small btn--outline"
                  href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(r.origin || r.city)}&destination=${encodeURIComponent('Ramkund, Nashik')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.cards.getDirections}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell tone="white" eyebrow={p.tipsEyebrow} title={p.tipsTitle} narrow>
        <TipList items={p.tips} />
        <div style={{ marginTop: 22 }}>
          <Callout title={p.calloutTitle}>{p.calloutBody}</Callout>
        </div>
      </SectionShell>

      <CtaBand
        eyebrow={p.cta.eyebrow}
        title={p.cta.title}
        text={p.cta.text}
        image="/images/pages/parking.jpg"
        actions={p.cta.actions}
      />
    </>
  );
}
