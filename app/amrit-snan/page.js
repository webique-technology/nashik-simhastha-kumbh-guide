import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import Countdown from '@/components/Countdown';
import Reveal from '@/components/Reveal';
import TiltCard from '@/components/TiltCard';
import SmartImage from '@/components/SmartImage';
import { ArticleLayout, Block, Callout, FactGrid, RelatedPages, TipList } from '@/components/Content';
import { getSnanDates } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import { kumbhEventSchema } from '@/lib/schema';

export const revalidate = 600;

export const metadata = buildMetadata({
  title: 'Amrit Snan 2027: Shahi Snan Dates, Meaning & Full Schedule',
  description:
    'What is Amrit Snan? Official Shahi Snan dates for Nashik Simhastha Kumbh Mela 2027 (2 Aug, 31 Aug, 11–12 Sep), procession order, rituals and how to take the holy dip safely.',
  path: '/amrit-snan',
});

const TOC = [
  { id: 'meaning', label: 'The meaning' },
  { id: 'two-hearts', label: 'Two sacred hearts' },
  { id: 'ritual', label: 'The ritual' },
  { id: 'safety', label: 'Participate safely' },
];

const IMAGES = ['/images/ghats/ramkund.jpg', '/images/ghats/ganga-ghat.jpg', '/images/attractions/kushavarta-kund.jpg'];

export default async function AmritSnanPage() {
  const snan = await getSnanDates();
  return (
    <>
      <JsonLd data={kumbhEventSchema(snan)} />
      <PageHero
        eyebrow="About Kumbh · Amrit Snan"
        title="Amrit Snan: Official Shahi Snan Dates & Schedule"
        intro="Three main dates. Two sacred sites. One timeless faith. The royal nectar bath is the heart of the Simhastha Kumbh."
        image="/images/ghats/ramkund.jpg"
        imageAlt="Pilgrims at Ramkund, Nashik"
        crumbs={[
          { name: 'About Kumbh', path: '/about-kumbh' },
          { name: 'Amrit Snan', path: '/amrit-snan' },
        ]}
      />

      {/* <section className="section section--white section--tight">
        <div className="container">
          <div className="countdown-wrap">
            <p className="countdown-label">Countdown to the first Amrit Snan</p>
            <Countdown target={`${snan[0].start}T00:00:00+05:30`} />
          </div>
          <div className="grid grid--3">
            {snan.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.1}>
                <TiltCard className="tilt">
                  <article className="snan-card">
                    <SmartImage src={IMAGES[i]} alt={`${s.label}, Nashik Kumbh 2027`} ratio="16 / 7" className="snan-card__image" sizes="(max-width: 768px) 100vw, 380px" />
                    <div className="snan-card__top">
                      <span className="snan-card__label">{s.label}</span>
                      <span className="snan-card__date">{s.display}</span>
                      <span className="snan-card__month">{s.month}</span>
                    </div>
                    <p>{s.note}</p>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <p className="center muted-p">Dates are subject to official confirmation. Verify with the Kumbh authority before travelling.</p>
        </div>
      </section> */}

      <ArticleLayout toc={TOC}>
        <Block id="meaning" eyebrow="Nectar bath" title="The Meaning of Amrit Snan" image="/images/pages/sadhus.jpg" imageAlt="Naga sadhus at a Kumbh">
          <p>
            <strong>Amrit Snan</strong> means &ldquo;nectar bath&rdquo;. It is also called <strong>Shahi Snan</strong>, the
            royal bath, because the akhadas arrive in grand processions with elephants, horses, chariots, flags, drums and
            gold and silver staves, led by their Mahamandaleshwars and Naga sadhus.
          </p>
          <p>
            It is believed that at these precise planetary moments the river carries the power of the Amrit that fell from the
            celestial pot. A dip on an Amrit Snan day is considered the most meritorious act of the entire Simhastha.
          </p>
        </Block>

        <Block id="two-hearts" eyebrow="Nashik + Trimbakeshwar" title="Two Sacred Hearts of the Mela">
          <FactGrid
            items={[
              { icon: 'water', value: 'Ramkund', label: 'Panchavati, Nashik: Vaishnav akhadas bathe here' },
              { icon: 'om', value: 'Kushavarta', label: 'Trimbakeshwar: Shaiva and Sanyasi akhadas bathe here' },
              { icon: 'map', value: '~30 km', label: 'Distance between the two snan sites' },
              { icon: 'clock', value: '3–4 AM', label: 'When pilgrims start reaching the ghats' },
            ]}
          />
        </Block>

        <Block id="ritual" eyebrow="Step by step" title="The Ritual" image="/images/ghats/goda-park-ghat.jpg" imageAlt="Godavari riverfront, Nashik" flip>
          <TipList
            icon="om"
            items={[
              { title: 'Before dawn:', text: 'pilgrims gather near the ghats from 3–4 AM as processions begin.' },
              { title: 'Akhadas first:', text: 'Naga sadhus and akhadas bathe in a fixed order of seniority.' },
              { title: 'Then householders:', text: 'general pilgrims take the dip once the akhadas have bathed.' },
              { title: 'Offerings:', text: 'flowers, milk and diyas are offered to the Godavari with prayers.' },
              { title: 'Darshan:', text: 'pilgrims visit Kalaram Mandir in Nashik or Trimbakeshwar Jyotirlinga.' },
            ]}
          />
        </Block>

        <Block id="safety" eyebrow="Stay safe" title="How to Participate Safely">
          <TipList
            items={[
              'Save your group leader’s number and 112 on every phone; write them on a card too.',
              'Agree on a meeting point (a temple, pole number or gate) before you enter the crowd.',
              'Follow barricades, one-way routes and the directions of police and volunteers.',
              'Carry very few valuables, a little cash, water and any medicines you need.',
              'Wear modest clothing you can bathe in, and keep a dry change in a plastic bag.',
              'Hold children’s hands at all times and get a free QR safety band for each of them.',
            ]}
          />
          <Callout tone="red" icon="alert" title="Never push or stop suddenly in a crowd">
            If the crowd surges, move diagonally away from the pressure, keep your arms in front of your chest and stay on
            your feet. Call 112 in any emergency.
          </Callout>
        </Block>
      </ArticleLayout>
      <RelatedPages
        items={[
          { title: 'Meet the Akhadas', text: 'The orders that lead the royal processions.', href: '/akhadas', image: '/images/pages/sadhus.jpg' },
          { title: 'Pooja Ghats', text: 'Where to bathe and perform rituals in Nashik.', href: '/ghats', image: '/images/ghats/ganga-ghat.jpg' },
          { title: 'Safety & Emergency', text: 'Helplines, lost-and-found and crowd safety.', href: '/emergency', image: '/images/pages/kumbh-crowd.jpg' },
        ]}
      />
    </>
  );
}
