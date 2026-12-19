import Link from 'next/link';
import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/Reveal';
import { SectionShell } from '@/components/Content';
import { getFaqs } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { faqSchema } from '@/lib/schema';

export const revalidate = 600;

export const metadata = buildMetadata({
  title: 'Nashik Kumbh Mela 2027 FAQ: Dates, Travel, Stay, Rituals & Safety',
  description:
    'Answers to the most common questions about Nashik Kumbh Mela 2027: Amrit Snan dates, how to reach, parking, hotels, tent cities, pujas, safety and QR bands.',
  path: '/faq',
});

export default async function FaqPage() {
  const faqs = await getFaqs();
  const topics = [...new Set(faqs.map((f) => f.topic || 'General'))];
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow="Help · FAQ"
        title="Frequently Asked Questions"
        intro="Quick answers about dates, travel, stays, rituals and safety at the Nashik Simhastha Kumbh Mela 2027."
        crumbs={[{ name: 'FAQ', path: '/faq' }]}
      >
        <div className="chips">
          {topics.map((t) => (
            <a key={t} href={`#${t.toLowerCase().replace(/\W+/g, '-')}`} className="chip">
              {t}
            </a>
          ))}
        </div>
      </PageHero>
      <SectionShell tone="cream" narrow>
        {topics.map((t) => (
          <Reveal key={t} className="faq-group">
            <div id={t.toLowerCase().replace(/\W+/g, '-')} className="anchor" />
            <h2 className="h3" style={{ marginTop: 32 }}>{t}</h2>
            <div className="faq">
              {faqs
                .filter((f) => (f.topic || 'General') === t)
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
          Still have a question? <Link href="/contact">Contact our help desk</Link>.
        </p>
      </SectionShell>
    </>
  );
}
