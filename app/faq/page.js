import Link from 'next/link';
import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/Reveal';
import { SectionShell } from '@/components/Content';
import { getFaqs } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { faqSchema } from '@/lib/schema';
import { getServerLocale } from '@/lib/i18n-server';
import { createTranslator, getDictionary } from '@/lib/dictionary';

export const revalidate = 600;

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t('pages.faq.metaTitle'),
    description: t('pages.faq.metaDescription'),
    path: '/faq',
    locale,
  });
}

export default async function FaqPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const p = dict.pages.faq;
  const faqs = await getFaqs(locale);
  const topics = [...new Set(faqs.map((f) => f.topic || p.generalTopic))];
  const makeAnchor = (str, idx) => `topic-${idx}`;

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        crumbs={[{ name: p.crumb, path: '/faq' }]}
      >
        <div className="chips">
          {topics.map((tName, idx) => (
            <a key={tName} href={`#${makeAnchor(tName, idx)}`} className="chip">
              {tName}
            </a>
          ))}
        </div>
      </PageHero>
      <SectionShell tone="cream" narrow>
        {topics.map((tName, idx) => (
          <Reveal key={tName} className="faq-group">
            <div id={makeAnchor(tName, idx)} className="anchor" />
            <h2 className="h3" style={{ marginTop: 32 }}>{tName}</h2>
            <div className="faq">
              {faqs
                .filter((f) => (f.topic || p.generalTopic) === tName)
                .map((f) => (
                  <details key={f.question}>
                    <summary>{f.question}</summary>
                    <p>{f.answer}</p>
                  </details>
                ))}
            </div>
          </Reveal>
        ))}
        <p className="muted-p">
          {p.stillQuestion} <Link href="/contact">{p.contactHelpDesk}</Link>.
        </p>
      </SectionShell>
    </>
  );
}
