import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { Callout, CtaBand, SectionShell, TipList } from '@/components/Content';
import Icon from '@/components/Icon';
import { HELPLINES } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Emergency Numbers & Safety Tips for Nashik Kumbh Mela 2027',
  description:
    'Emergency helpline numbers for Nashik Kumbh Mela 2027 (112, 108, 100, 1363, 1098) plus crowd safety, lost and found, health, river safety and women and child safety tips.',
  path: '/emergency',
});

const SAFETY = [
  {
    icon: 'users',
    title: 'Crowd safety',
    items: [
      'Move with the flow; never push, run or stop suddenly.',
      'If a crowd surges, move diagonally to the edge and keep your arms in front of your chest.',
      'Avoid bottlenecks such as bridges, narrow lanes and ghat steps at peak hours.',
      'Follow police, volunteers, barricades and one-way signs.',
    ],
  },
  {
    icon: 'heart',
    title: 'Family and children',
    items: [
      'Get a free QR safety band for every child and senior citizen.',
      'Put a note with your name and phone number in every child’s pocket.',
      'Fix a meeting point (gate, temple or pole number) before entering the crowd.',
      'Take a photo of your children each morning to show what they are wearing.',
    ],
  },
  {
    icon: 'water',
    title: 'River safety',
    items: [
      'Bathe only in barricaded bathing zones, never in deep water.',
      'Hold the chains or railings; steps can be slippery and currents strong.',
      'Do not bathe alone, at night, or after a heavy meal.',
      'Follow lifeguards and NDRF/SDRF teams stationed at the ghats.',
    ],
  },
  {
    icon: 'hospital',
    title: 'Health',
    items: [
      'Drink only sealed or purified water and carry ORS.',
      'Carry your regular medicines, a prescription copy and a medical card.',
      'Use the free health camps and first-aid posts in the Mela area.',
      'Wear comfortable footwear and protect yourself from sun and rain.',
    ],
  },
  {
    icon: 'bag',
    title: 'Belongings and money',
    items: [
      'Carry little cash and keep it in a zipped inner pocket.',
      'Use UPI where possible; keep phone and ID in a waterproof pouch.',
      'Use official cloakrooms (jamghar) for bags before bathing.',
      'Beware of fake guides, touts and anyone asking for OTPs.',
    ],
  },
  {
    icon: 'shield',
    title: 'Women’s safety',
    items: [
      'Use women-only bathing and changing areas at the ghats.',
      'Call 1091 or 112 if you feel unsafe; women police help desks are available.',
      'Share live location with family when moving through crowds.',
      'Report harassment immediately to the nearest police post.',
    ],
  },
];

export default function EmergencyPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan Your Visit · Safety"
        title="Emergency Contacts & Safety Tips"
        intro="Save these numbers before you travel. In any life-threatening emergency, call 112 for police, fire and medical help, 24×7."
        image="/images/pages/kumbh-crowd.jpg"
        imageAlt="Crowds at a Kumbh Mela"
        crumbs={[
          { name: 'Plan Your Visit', path: '/quick-guide' },
          { name: 'Safety & Emergency', path: '/emergency' },
        ]}
      >
        <div className="btn-row">
          <a href="tel:112" className="btn btn--gold btn--large">
            <Icon name="phone" size={20} /> Call 112
          </a>
          <a href="tel:108" className="btn btn--ghost btn--large">
            Ambulance 108
          </a>
        </div>
      </PageHero>

      <SectionShell id="numbers" tone="cream" eyebrow="Tap to call" title="Emergency Helpline Numbers">
        <div className="grid grid--3">
          {HELPLINES.map((h, i) => (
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
          <Callout tone="saffron" title="Mela control rooms and lost & found">
            The Kumbh administration sets up control rooms, police help posts and <strong>Lost &amp; Found (Bhule-Bhatke)
            centres</strong> across Nashik and Trimbakeshwar. If someone in your group is missing, go to the nearest police
            post or help desk immediately, or call 112.
          </Callout>
        </div>
      </SectionShell>

      <SectionShell id="safety-tips" tone="white" eyebrow="Stay safe" title="Safety Tips for Pilgrims">
        <div className="grid grid--3">
          {SAFETY.map((s, i) => (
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

      <SectionShell tone="cream" eyebrow="Before you leave home" title="Emergency Checklist" narrow>
        <TipList
          items={[
            'Save 112, 108 and your group leader’s number on every phone.',
            'Write emergency contacts on a card in each person’s pocket.',
            'Carry a photo ID and a photocopy, plus a medical card for elders.',
            'Charge your phone fully and carry a power bank.',
            'Request free QR safety bands for the whole family.',
          ]}
        />
        <p className="muted-p">
          Something wrong on this page? <Link href="/contact">Tell us</Link> and we will correct it.
        </p>
      </SectionShell>

      <CtaBand
        eyebrow="Pilgrim safety initiative"
        title="Get free QR safety bands for your family"
        text="If anyone gets separated, a quick scan helps volunteers and police reunite you faster."
        image="/images/ghats/ramkund.jpg"
        actions={[
          { label: 'Request a QR Band', href: '/request-qr-band' },
          { label: 'Contact & Help', href: '/contact' },
        ]}
      />
    </>
  );
}
