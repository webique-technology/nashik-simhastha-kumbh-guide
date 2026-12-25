import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Countdown from '@/components/Countdown';
import JsonLd from '@/components/JsonLd';
import { ArticleLayout, Block, Callout, DataTable, RelatedPages, Timeline, TipList } from '@/components/Content';
import { getSnanDates } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { faqSchema, kumbhEventSchema } from '@/lib/schema';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export const revalidate = 600;

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.dates.metaTitle'),
    description: t('pages.dates.metaDescription'),
    path: '/kumbh-mela-dates',
    locale,
  });
}

export default async function DatesPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.dates;
  const snan = await getSnanDates(locale);

  return (
    <>
      <JsonLd data={[kumbhEventSchema(snan, locale), faqSchema(p.faqs)]} />
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/ghats/ganga-ghat.jpg"
        imageAlt={p.imageAlt}
        crumbs={[
          { name: p.parentCrumb, path: '/about-kumbh' },
          { name: p.crumb, path: '/kumbh-mela-dates' },
        ]}
        meta={p.meta}
      />
      <ArticleLayout toc={p.toc}>
        <Block id="countdown" eyebrow={p.countdownEyebrow} title={p.countdownTitle}>
          <div className="countdown-wrap" style={{ marginBottom: 0, textAlign: 'left' }}>
            <Countdown target={`${snan[0].start}T00:00:00+05:30`} />
          </div>
        </Block>

        <Block id="amrit-snan" eyebrow={p.snanEyebrow} title={p.snanTitle}>
          <DataTable columns={p.tableColumns} rows={p.tableRows} />
          <Callout title={p.calloutTitle}>{p.calloutBody}</Callout>
        </Block>

        <Block id="major" eyebrow={p.majorEyebrow} title={p.majorTitle}>
          <Timeline items={p.timeline} />
        </Block>

        <Block id="calendar" eyebrow={p.calendarEyebrow} title={p.calendarTitle}>
          {p.calendarBody.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </Block>

        <Block id="plan" eyebrow={p.planEyebrow} title={p.planTitle}>
          <TipList items={p.planTips} />
          <p style={{ marginTop: 18 }}>
            <Link href="/where-to-stay" className="link-strong">{p.findStayLink}</Link>{'   '}
            <Link href="/how-to-reach" className="link-strong">{p.howToReachLink}</Link>
          </p>
        </Block>

        <Block id="faq" eyebrow={p.faqEyebrow} title={p.faqTitle}>
          <div className="faq">
            {p.faqs.map((f) => (
              <details key={f.question}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </Block>
      </ArticleLayout>
      <RelatedPages items={p.related} />
    </>
  );
}
