import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Countdown from '@/components/Countdown';
import JsonLd from '@/components/JsonLd';
import { ArticleLayout, Block, Callout, DataTable, RelatedPages, Timeline, TipList } from '@/components/Content';
import { getSnanDates } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { faqSchema, kumbhEventSchema } from '@/lib/schema';

export const revalidate = 600;

export const metadata = buildMetadata({
  title: 'Nashik Kumbh Mela 2027 Dates: Amrit Snan Schedule & Calendar',
  description:
    'Nashik Kumbh Mela 2027 dates: Amrit Snan on 2 August, 31 August and 11–12 September 2027, main Mela from 15 June to 30 September 2027, Nagar Pradakshina and closing dates.',
  path: '/kumbh-mela-dates',
});

const TOC = [
  { id: 'countdown', label: 'Countdown' },
  { id: 'amrit-snan', label: 'Amrit Snan dates' },
  { id: 'major', label: 'Major Mela dates' },
  { id: 'calendar', label: 'Simhastha calendar' },
  { id: 'plan', label: 'Plan around the dates' },
  { id: 'faq', label: 'Date FAQs' },
];

const FAQS = [
  { question: 'When is the first Amrit Snan of Nashik Kumbh 2027?', answer: 'The first Amrit Snan is on Monday, 2 August 2027 (Ashadh Somvati Amavasya) at Ramkund, Nashik.' },
  { question: 'Why are there two dates for the third Amrit Snan?', answer: 'The Vaishnav akhadas bathe at Ramkund, Nashik on 11 September 2027, and the Shaiva akhadas bathe at Kushavarta Tirtha, Trimbakeshwar on 12 September 2027.' },
  { question: 'When does the Nashik Simhastha end?', answer: 'The Simhastha period formally closes with Dhwajavatarana (flag lowering) on 24 July 2028.' },
  { question: 'When is the next Nashik Kumbh after 2027?', answer: 'The Simhastha returns to Nashik every twelve years, so the next one is expected around 2039.' },
];

export default async function DatesPage() {
  const snan = await getSnanDates();
  return (
    <>
      <JsonLd data={[kumbhEventSchema(snan), faqSchema(FAQS)]} />
      <PageHero
        eyebrow="About Kumbh · Dates"
        title="Nashik Kumbh Mela 2027 Dates"
        intro="Amrit Snan schedule and calendar for the Simhastha Kumbh at Nashik and Trimbakeshwar, from the flag hoisting to the closing ceremony."
        image="/images/ghats/ganga-ghat.jpg"
        imageAlt="The Godavari at Nashik"
        crumbs={[
          { name: 'About Kumbh', path: '/about-kumbh' },
          { name: 'Kumbh Mela Dates', path: '/kumbh-mela-dates' },
        ]}
        meta={['Main Mela: 15 Jun – 30 Sep 2027', '3 Amrit Snan dates', 'Last reviewed: Nov 2026']}
      />
      <ArticleLayout toc={TOC}>
        <Block id="countdown" eyebrow="Mark your calendar" title="Countdown to the First Amrit Snan">
          <div className="countdown-wrap" style={{ marginBottom: 0, textAlign: 'left' }}>
            <Countdown target={`${snan[0].start}T00:00:00+05:30`} />
          </div>
        </Block>

        <Block id="amrit-snan" eyebrow="Royal baths" title="Amrit Snan (Shahi Snan) Dates 2027">
          <DataTable
            columns={['Amrit Snan', 'Date', 'Tithi', 'Place']}
            rows={[
              ['1st Amrit Snan', 'Mon, 2 Aug 2027', 'Ashadh Somvati Amavasya', 'Ramkund, Nashik'],
              ['2nd Amrit Snan', 'Tue, 31 Aug 2027', 'Shravan Amavasya', 'Ramkund, Nashik'],
              ['3rd Amrit Snan (Vaishnav)', 'Sat, 11 Sep 2027', 'Bhadrapada Shuddha Ekadashi', 'Ramkund (Ramtirth), Nashik'],
              ['3rd Amrit Snan (Shaiva)', 'Sun, 12 Sep 2027', 'Bhadrapada Shuddha Dwadashi (Vaman Dwadashi)', 'Kushavarta Tirtha, Trimbakeshwar'],
            ]}
          />
          <Callout title="Nashik and Trimbakeshwar are about 30 km apart">
            If you plan to attend both third-snan days, stay in one town and travel very early. Roads close and traffic is
            diverted on snan days.
          </Callout>
        </Block>

        <Block id="major" eyebrow="Milestones" title="Major Nashik Kumbh Mela 2027 Dates">
          <Timeline
            items={[
              { when: '31 Oct 2026', title: 'Dhwajarohan', text: 'Flag hoisting at 12:02 PM formally begins the Simhastha period.' },
              { when: '15 Jun 2027', title: 'Main Mela begins', text: 'Akhada camps, tent cities and pilgrim services open in full.' },
              { when: '29 Jul 2027', title: 'Nagar Pradakshina', text: 'Ceremonial procession around Nashik city (time to be announced).' },
              { when: '2 Aug 2027', title: '1st Amrit Snan', text: 'Ashadh Somvati Amavasya at Ramkund.' },
              { when: '31 Aug 2027', title: '2nd Amrit Snan', text: 'Shravan Amavasya at Ramkund.' },
              { when: '11–12 Sep 2027', title: '3rd Amrit Snan', text: 'Vaishnav at Ramkund, Shaiva at Trimbakeshwar.' },
              { when: '30 Sep 2027', title: 'Main Mela ends', text: 'Most camps and temporary facilities wind down.' },
              { when: '24 Jul 2028', title: 'Dhwajavatarana', text: 'Flag lowering at 3:36 PM closes the Simhastha.' },
            ]}
          />
        </Block>

        <Block id="calendar" eyebrow="More bathing days" title="The Full Simhastha Snan Calendar">
          <p>
            Besides the three Amrit Snans, the official calendar lists many <strong>parvakal</strong> bathing days (such as
            Ekadashi, Purnima and Amavasya) through the Simhastha year. These days are auspicious and usually less crowded
            than the royal baths, which makes them a good choice for families, children and senior pilgrims.
          </p>
          <p>
            Check the official Simhastha snan calendar published by the Government of Maharashtra for exact muhurat timings.
          </p>
        </Block>

        <Block id="plan" eyebrow="Practical" title="Plan Your Trip Around the Dates">
          <TipList
            items={[
              'Book rooms 3–6 months ahead. Stays near Ramkund and Trimbakeshwar fill first.',
              'Book trains 90–120 days ahead; set IRCTC alerts for Nashik Road (NK).',
              'Arrive at least one day before a snan day; roads close from the previous night.',
              'Expect to walk 3–6 km on snan days because vehicles stop far from the ghats.',
              'Request a free QR safety band for each family member before you travel.',
            ]}
          />
          <p style={{ marginTop: 18 }}>
            <Link href="/where-to-stay" className="link-strong">Find a stay →</Link>{'   '}
            <Link href="/how-to-reach" className="link-strong">How to reach Nashik →</Link>
          </p>
        </Block>

        <Block id="faq" eyebrow="Quick answers" title="Kumbh Mela Date FAQs">
          <div className="faq">
            {FAQS.map((f) => (
              <details key={f.question}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </Block>
      </ArticleLayout>
      <RelatedPages
        items={[
          { title: 'What is Amrit Snan?', text: 'Meaning, procession order and safety on snan days.', href: '/amrit-snan', image: '/images/ghats/ramkund.jpg' },
          { title: 'Where to Stay', text: 'Hotels, lodges, dharamshalas and tent cities.', href: '/where-to-stay', image: '/images/categories/hotel.jpg' },
          { title: 'Kumbh Parking', text: 'Where to park and how shuttle buses work.', href: '/kumbh-parking', image: '/images/pages/parking.jpg' },
        ]}
      />
    </>
  );
}
