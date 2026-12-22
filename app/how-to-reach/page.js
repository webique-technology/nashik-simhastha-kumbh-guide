import PageHero from '@/components/PageHero';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { Callout, CtaBand, FactGrid, SectionShell, TipList } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'How to Reach Nashik for Kumbh Mela 2027: Train, Flight, Road & Bus',
  description:
    'How to reach Nashik for the Kumbh Mela 2027 by train (Nashik Road), flight (Ozar airport, Mumbai), road and bus, with distances and travel times from Mumbai, Pune, Thane, Shirdi, Surat, Indore and more.',
  path: '/how-to-reach',
});

const MODES = [
  {
    icon: 'train',
    title: 'By Train',
    text: 'Nashik Road Junction (NK) is the main station, about 10 km from Panchavati and the ghats.',
    points: [
      'Mumbai CSMT → Nashik Road: about 3–3.5 hrs (Panchavati, Godavari, Rajyarani, Devgiri Express).',
      'Delhi (Hazrat Nizamuddin) → Nashik Road: about 15–17 hrs by Rajdhani and superfast trains.',
      'Book 90–120 days ahead; special Kumbh trains are usually announced closer to the dates.',
    ],
  },
  {
    icon: 'plane',
    title: 'By Flight',
    text: 'Nashik Airport at Ozar (ISK) is about 20–24 km from the city, with limited domestic flights.',
    points: [
      'Mumbai (BOM) is the nearest major airport, about 170 km away (3.5–5 hrs by road).',
      'Pune (PNQ) is about 210 km away; Shirdi airport (SAG) is about 90 km away.',
      'Taxi fares can rise 3–5 times on Amrit Snan days, so pre-book your transfer.',
    ],
  },
  {
    icon: 'bus',
    title: 'By Road & Bus',
    text: 'Nashik is well connected by national highways and MSRTC buses from across Maharashtra.',
    points: [
      'Mumbai–Nashik via the Mumbai–Agra highway (NH-160 / old NH-3) through Kasara Ghat.',
      'Samruddhi Expressway connects Nashik (Igatpuri) with Mumbai and Nagpur.',
      'MSRTC Shivneri and Shivshahi buses run from Mumbai, Thane, Pune and Shirdi.',
    ],
  },
  {
    icon: 'car',
    title: 'Getting Around',
    text: 'Autos, city buses (Citylinc), app cabs and special Kumbh shuttle buses.',
    points: [
      'Roads near the ghats close to vehicles on snan days; be ready to walk 3–6 km.',
      'Use the official shuttle buses from parking hubs to the Mela area.',
      'Agree auto fares in advance or use metered and app-based rides.',
    ],
  },
];

const ROUTES = [
  { city: 'Mumbai', km: '~170 km', road: '3.5–5 hrs via NH-160 / Kasara Ghat', rail: '3–3.5 hrs to Nashik Road', bus: 'MSRTC from Dadar, Borivali, Mumbai Central' },
  { city: 'Thane', km: '~150 km', road: '3–4.5 hrs via Bhiwandi, Kasara', rail: '3 hrs to Nashik Road', bus: 'MSRTC from Thane (Khopat)' },
  { city: 'Navi Mumbai', km: '~165 km', road: '3.5–5 hrs via Thane–Bhiwandi', rail: 'Change at Thane or Kalyan', bus: 'MSRTC and private operators' },
  { city: 'Pune', km: '~210 km', road: '4.5–6 hrs via Chakan, Sangamner, Sinnar', rail: 'No direct fast train; 5–7 hrs with change', bus: 'Shivneri from Pune Station, Shivajinagar' },
  { city: 'Shirdi', km: '~90 km', road: '2–2.5 hrs via Sinnar', rail: 'Sainagar Shirdi station, then road', bus: 'Frequent MSRTC buses' },
  { city: 'Trimbakeshwar', km: '~30 km', road: '45 min–1.5 hrs from Nashik', rail: 'No station; nearest is Nashik Road', bus: 'MSRTC shuttles from Nashik CBS' },
  { city: 'Chh. Sambhajinagar', km: '~190 km', road: '4–5 hrs via Vaijapur, Yeola', rail: 'Via Manmad junction', bus: 'MSRTC from Central Bus Stand' },
  { city: 'Ahilyanagar', km: '~180 km', road: '3.5–4.5 hrs via Sinnar', rail: 'Limited; road is better', bus: 'MSRTC services' },
  { city: 'Dhule', km: '~160 km', road: '3–4 hrs via NH-52 / Malegaon', rail: 'Via Manmad junction', bus: 'MSRTC services' },
  { city: 'Surat', km: '~230 km', road: '5–6 hrs via Saputara or Vapi', rail: 'Via Jalgaon or Mumbai; road preferred', bus: 'Private sleeper buses' },
  { city: 'Vadodara', km: '~420 km', road: '8–9 hrs', rail: 'Via Surat and Jalgaon', bus: 'Overnight private buses' },
  { city: 'Ahmedabad', km: '~490 km', road: '9–10 hrs', rail: 'Overnight via Surat / Jalgaon', bus: 'Overnight private buses' },
  { city: 'Indore', km: '~420 km', road: '8–9 hrs via NH-52 (Dhule)', rail: 'Via Manmad / Bhusawal', bus: 'Overnight private buses' },
  { city: 'New Delhi', km: '~1,250 km', road: '20+ hrs; train or flight recommended', rail: '15–17 hrs to Nashik Road', bus: '—' },
];

export default function HowToReachPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan Your Visit · Routes"
        title="How to Reach Nashik"
        intro="Routes and navigation for the Simhastha Kumbh Mela 2027: trains, flights, highways, buses and local transport to the ghats."
        image="/images/pages/highway.jpg"
        imageAlt="Highway near Nashik"
        crumbs={[
          { name: 'Plan Your Visit', path: '/quick-guide' },
          { name: 'How to Reach Nashik', path: '/how-to-reach' },
        ]}
        meta={['Nashik Road station (NK)', 'Ozar airport (ISK)', 'Mumbai ~170 km']}
      />

      <section className="section section--cream section--tight">
        <div className="container">
          <FactGrid
            items={[
              { icon: 'train', value: 'Nashik Road', label: 'Main railway station, ~10 km from Ramkund' },
              { icon: 'plane', value: 'Ozar (ISK)', label: 'Nashik airport, ~22 km from the city' },
              { icon: 'map', value: '170 km', label: 'From Mumbai by road' },
              { icon: 'om', value: '30 km', label: 'Nashik to Trimbakeshwar' },
            ]}
          />
        </div>
      </section>

      <SectionShell tone="white" eyebrow="Choose your mode" title="Ways to Reach Nashik">
        <div className="grid grid-transport">
          {MODES.map((m, i) => (
            <Reveal key={m.title} delay={(i % 2) * 0.08}>
              <article className="mode">
                <span className="mode__icon">
                  <Icon name={m.icon} size={30} />
                </span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <ul>
                  {m.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell tone="cream" eyebrow="Key routes" title="Distances and Travel Times" text="Approximate figures in normal traffic. On Amrit Snan days expect 5–8 hour delays near Nashik; travel a day early.">
        <div className="grid grid-transport-2">
          {ROUTES.map((r, i) => (
            <Reveal key={r.city} delay={(i % 3) * 0.06}>
              <article className="route">
                <div className="route__head">
                  <h3 className="route__city">{r.city}</h3>
                  <span className="route__km">{r.km}</span>
                </div>
                <dl>
                  <div>
                    <dt><Icon name="car" size={15} /> Road</dt>
                    <dd>{r.road}</dd>
                  </div>
                  <div>
                    <dt><Icon name="train" size={15} /> Rail</dt>
                    <dd>{r.rail}</dd>
                  </div>
                  <div>
                    <dt><Icon name="bus" size={15} /> Bus</dt>
                    <dd>{r.bus}</dd>
                  </div>
                </dl>
                <a
                  className="btn btn--small btn--outline"
                  href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(r.city === 'Chh. Sambhajinagar' ? 'Chhatrapati Sambhajinagar' : r.city)}&destination=${encodeURIComponent('Ramkund, Nashik')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </SectionShell>

      <SectionShell tone="white" eyebrow="Travel smart" title="Travel Tips for Snan Days" narrow>
        <TipList
          items={[
            'Leave very early (before 2 AM) or arrive the day before an Amrit Snan.',
            'Download offline maps; mobile networks get congested near the ghats.',
            'Park only at official parking hubs and use shuttle buses to the Mela area.',
            'Keep your train/bus tickets and ID in a waterproof pouch.',
            'Check traffic advisories from Nashik Police before you set out.',
          ]}
        />
        <div style={{ marginTop: 22 }}>
          <Callout title="Routes change during the Mela">
            Special one-way systems, diversions and vehicle bans are announced by the authorities before each snan. Follow
            official advisories over any map app.
          </Callout>
        </div>
      </SectionShell>

      <CtaBand
        eyebrow="Arriving by car?"
        title="Find official parking and shuttle points"
        text="See where to park for Nashik and Trimbakeshwar, and how the shuttle buses work on snan days."
        image="/images/pages/parking.jpg"
        actions={[
          { label: 'Kumbh Parking Guide', href: '/kumbh-parking' },
          { label: 'Find a Stay', href: '/where-to-stay' },
        ]}
      />
    </>
  );
}
