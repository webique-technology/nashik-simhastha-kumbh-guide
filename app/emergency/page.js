import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { Callout, CtaBand, SectionShell, TipList } from '@/components/Content';
import Icon from '@/components/Icon';
import { getHelplines } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.emergency.metaTitle'),
    description: t('pages.emergency.metaDescription'),
    path: '/emergency',
    locale,
  });
}

export default function EmergencyPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.emergency;
  const helplines = getHelplines(locale);

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/pages/kumbh-crowd.jpg"
        imageAlt={p.imageAlt}
        crumbs={[
          { name: p.parentCrumb, path: '/quick-guide' },
          { name: p.crumb, path: '/emergency' },
        ]}
      >
        <div className="btn-row">
          <a href="tel:112" className="btn btn--gold btn--large">
            <Icon name="phone" size={20} /> {p.call112}
          </a>
          <a href="tel:108" className="btn btn--ghost btn--large">
            {p.ambulance108}
          </a>
        </div>
      </PageHero>

      <SectionShell id="numbers" tone="cream" eyebrow={p.numbersEyebrow} title={p.numbersTitle}>
        <div className="grid grid--3">
          {helplines.map((h, i) => (
            <Reveal key={h.number} delay={(i % 3) * 0.06}>
              <a href={`tel:${h.number}`} className="helpline">
                <span className="helpline__num">{h.number}</span>
                <span>
                  <strong>{h.label}</strong>
                  <span>{h.note}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <div style={{ marginTop: 24 }}>
          <Callout tone="saffron" title={p.calloutTitle}>
            {p.calloutBody}
          </Callout>
        </div>
      </SectionShell>

      <SectionShell id="safety-tips" tone="white" eyebrow={p.safetyEyebrow} title={p.safetyTitle}>
        <div className="grid grid--3">
          {p.safetyCards.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.06}>
              <article className="mode">
                <span className="mode__icon">
                  <Icon name={s.icon} size={28} />
                </span>
                <h3>{s.title}</h3>
                <TipList items={s.items} />
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell tone="cream" eyebrow={p.checklistEyebrow} title={p.checklistTitle} narrow>
        <TipList items={p.checklistItems} />
        <p className="muted-p">
          {p.wrongPrefix} <Link href="/contact">{p.wrongLink}</Link> {p.wrongSuffix}
        </p>
      </SectionShell>

      <CtaBand
        eyebrow={p.cta.eyebrow}
        title={p.cta.title}
        text={p.cta.text}
        image="/images/ghats/ramkund.jpg"
        actions={p.cta.actions}
      />
    </>
  );
}
