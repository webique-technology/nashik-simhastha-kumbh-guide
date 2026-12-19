import PageHero from '@/components/PageHero';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import Link from 'next/link';
import { CtaBand, FactGrid, SectionShell, Timeline, TipList } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Nashik Kumbh Mela 2027 Quick Guide: Plan Your Pilgrimage Step by Step',
  description:
    'A quick, step-by-step planner for the Nashik Kumbh Mela 2027: key dates, when to book, what to pack, snan-day plan and the essential links for pilgrims.',
  path: '/quick-guide',
});

const ESSENTIALS = [
  { icon: 'calendar', title: 'Kumbh Mela Dates', text: 'Amrit Snan and Mela calendar', href: '/kumbh-mela-dates' },
  { icon: 'map', title: 'How to Reach', text: 'Train, flight and road routes', href: '/how-to-reach' },
  { icon: 'hotel', title: 'Where to Stay', text: 'Hotels, lodges and tent camps', href: '/where-to-stay' },
  { icon: 'waves', title: 'Pooja Ghats', text: 'Ramkund and sacred ghats', href: '/ghats' },
  { icon: 'parking', title: 'Kumbh Parking', text: 'Parking hubs and shuttles', href: '/kumbh-parking' },
  { icon: 'pandit', title: 'Book a Pandit', text: 'Pujas in Nashik and Trimbak', href: '/services/pandit-in-nashik' },
  { icon: 'shield', title: 'Safety & Emergency', text: 'Helplines and crowd tips', href: '/emergency' },
  { icon: 'check', title: 'Free QR Band', text: 'Family safety wristbands', href: '/request-qr-band' },
];

export default function QuickGuidePage() {
  return (
    <>
      <PageHero
        eyebrow="Plan Your Visit"
        title="Kumbh Mela Quick Guide"
        intro="Everything you need on one page: key facts, a step-by-step planning timeline, a packing list and your snan-day plan."
        image="/images/ghats/goda-park-ghat.jpg"
        imageAlt="Godavari riverfront in Nashik"
        crumbs={[{ name: 'Quick Guide', path: '/quick-guide' }]}
        meta={['5-minute read', 'Printable checklist']}
      />

      <section className="section section--cream section--tight">
        <div className="container">
          <FactGrid
            items={[
              { icon: 'calendar', value: '2 Aug 2027', label: '1st Amrit Snan, Ramkund' },
              { icon: 'calendar', value: '31 Aug 2027', label: '2nd Amrit Snan, Ramkund' },
              { icon: 'calendar', value: '11–12 Sep', label: '3rd Amrit Snan, Nashik & Trimbak' },
              { icon: 'train', value: 'Nashik Road', label: 'Main railway station (NK)' },
              { icon: 'phone', value: '112', label: 'All emergencies, 24×7' },
            ]}
          />
        </div>
      </section>

      <SectionShell tone="white" eyebrow="Essentials" title="Your Kumbh Toolkit">
        <div className="plan-grid">
          {ESSENTIALS.map((e, i) => (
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

      <SectionShell tone="cream" eyebrow="Step by step" title="Your Planning Timeline" narrow>
        <Timeline
          items={[
            { when: '6 months before', title: 'Choose dates and book your stay', text: 'Decide on Nashik, Trimbakeshwar or both, and book rooms near your ghat.' },
            { when: '4 months before', title: 'Book trains and flights', text: 'Railway booking opens 120 days ahead. Book return tickets too.' },
            { when: '2 months before', title: 'Request QR bands and plan pujas', text: 'Order free QR safety bands and book your pandit for the rituals you want.' },
            { when: '2 weeks before', title: 'Check official advisories', text: 'Look up the final parking plan, road closures and snan timings.' },
            { when: '1 day before', title: 'Arrive and walk the route', text: 'Reach Nashik early, locate your ghat, shuttle point and meeting point.' },
            { when: 'Snan day', title: 'Start before dawn', text: 'Leave at 3–4 AM, carry little, stay together and follow the volunteers.' },
          ]}
        />
      </SectionShell>

      <SectionShell tone="white" eyebrow="Pack right" title="Packing Checklist" narrow>
        <div className="grid grid--2">
          <TipList items={['Photo ID + photocopy', 'Booking confirmations (offline)', 'Small cash + UPI', 'Phone, power bank, charger', 'Waterproof pouch']} />
          <TipList items={['Bathing clothes + towel', 'Dry change of clothes', 'Raincoat / umbrella', 'Medicines + ORS', 'Emergency contact card']} />
        </div>
      </SectionShell>

      <CtaBand
        eyebrow="Ready to plan?"
        title="Find a verified stay near the ghats"
        text="Hotels, lodges, resorts and tent camps for every budget."
        image="/images/categories/hotel.jpg"
        actions={[
          { label: 'Where to Stay', href: '/where-to-stay' },
          { label: 'Request a QR Band', href: '/request-qr-band' },
        ]}
      />
    </>
  );
}
