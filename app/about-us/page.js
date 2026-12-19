import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icon';
import { Block, CtaBand, SectionShell } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = buildMetadata({
  title: 'About Us: Nashik Kumbh Mela Guide',
  description:
    'Nashik Kumbh Mela Guide is an independent pilgrim information portal by a local Nashik team, helping families plan a safer, smoother Simhastha Kumbh 2027.',
  path: '/about-us',
});

const VALUES = [
  { icon: 'check', title: 'Verified information', text: 'We cross-check dates, routes and rules with official sources and update pages as announcements change.' },
  { icon: 'users', title: 'Pilgrims first', text: 'Clear, simple guidance for families, elders and first-time visitors, in plain language.' },
  { icon: 'shield', title: 'Safety focus', text: 'From QR safety bands to helpline numbers, we put safety information one tap away.' },
  { icon: 'heart', title: 'Local and honest', text: 'Run from Nashik by people who know the ghats, roads and temples first-hand.' },
];

export default function AboutUsPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Your Local Guide to the Simhastha Kumbh"
        intro="We are a small team from Nashik building the most complete, trustworthy guide for pilgrims visiting the Kumbh Mela 2027."
        image="/images/ghats/ramkund.jpg"
        imageAlt="Ramkund, Nashik"
        crumbs={[{ name: 'About Us', path: '/about-us' }]}
      />
      <section className="section section--cream section--tight">
        <div className="container container--narrow">
          <Block title="Why we built this guide" eyebrow="Our story">
            <p>
              Every twelve years, crores of pilgrims arrive in Nashik and Trimbakeshwar for the Simhastha Kumbh. Many reach
              the city for the first time, often with children and elders, and find information scattered across dozens of
              sources.
            </p>
            <p>
              {SITE.name} brings it together: Amrit Snan dates, ghats, routes, parking, safety tips and a directory of
              verified hotels, pandits, travel services and hospitals, so that families can focus on their pilgrimage.
            </p>
            <p>
              We are an <strong>independent, privately run portal</strong>. We are not affiliated with any government body or
              the Kumbh Mela administration, and we always point you to official sources for announcements.
            </p>
          </Block>
        </div>
      </section>
      <SectionShell tone="white" eyebrow="What we stand for" title="Our Promise to Pilgrims">
        <div className="grid grid--4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <article className="mode">
                <span className="mode__icon">
                  <Icon name={v.icon} size={28} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell>
      <CtaBand
        eyebrow="Work with us"
        title="List your business or report an update"
        text="Hotels, pandits, drivers and restaurants can join the directory. Spotted an error? Tell us and we will fix it."
        actions={[
          { label: 'Contact Us', href: '/contact' },
          { label: 'Read the FAQ', href: '/faq' },
        ]}
      />
    </>
  );
}
