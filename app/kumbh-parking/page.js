import PageHero from '@/components/PageHero';
import { ArticleLayout, Block, Callout, DataTable, FactGrid, RelatedPages, TipList } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Kumbh Mela Parking 2027: Nashik & Trimbakeshwar Parking and Shuttle Guide',
  description:
    'Parking guide for Nashik Kumbh Mela 2027: how the parking hubs and shuttle buses work, which entry road to use from Mumbai, Pune, Gujarat and Marathwada, and parking rules on Amrit Snan days.',
  path: '/kumbh-parking',
});

const TOC = [
  { id: 'how', label: 'How Kumbh parking works' },
  { id: 'corridors', label: 'Parking by entry road' },
  { id: 'trimbak', label: 'Trimbakeshwar parking' },
  { id: 'rules', label: 'Rules and tips' },
  { id: 'two-wheelers', label: 'Two-wheelers & taxis' },
];

export default function ParkingPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan Your Visit · Parking"
        title="Kumbh Parking Guide"
        intro="Where to leave your vehicle, how the shuttle buses work, and the rules that keep traffic moving during the Simhastha Kumbh."
        image="/images/pages/parking.jpg"
        imageAlt="Vehicle parking area"
        crumbs={[
          { name: 'Plan Your Visit', path: '/quick-guide' },
          { name: 'Kumbh Parking', path: '/kumbh-parking' },
        ]}
        meta={['Park at the city edge', 'Shuttle to the ghats', 'No parking on snan routes']}
      />
      <ArticleLayout toc={TOC}>
        <Block id="how" eyebrow="The system" title="How Kumbh Parking Works">
          <p>
            During the Simhastha, private vehicles are not allowed near Ramkund, Panchavati or the Kushavarta area on major
            days. Instead, the authorities set up <strong>large parking hubs on every highway entering Nashik</strong>, and
            run <strong>shuttle buses</strong> from these hubs to drop points near the Mela area.
          </p>
          <FactGrid
            items={[
              { icon: 'parking', value: 'Outer hubs', label: 'Big parking grounds at each city entry road' },
              { icon: 'bus', value: 'Shuttles', label: 'Buses from hubs to Mela drop points' },
              { icon: 'users', value: 'Walk', label: 'Last 1–3 km to the ghats on foot' },
              { icon: 'alert', value: 'Snan days', label: 'Strictest restrictions, from the night before' },
            ]}
          />
          <Callout title="Official locations are announced closer to the Mela">
            Nashik Police and the Mela administration publish the final list of parking grounds, shuttle routes and
            diversions before each Amrit Snan. Always follow the latest official plan and the signboards on the road.
          </Callout>
        </Block>

        <Block id="corridors" eyebrow="Which side are you coming from?" title="Parking by Entry Road">
          <DataTable
            columns={['Coming from', 'Highway into Nashik', 'Where to look for parking']}
            rows={[
              ['Mumbai, Thane, Igatpuri', 'Mumbai–Agra Highway (NH-160) via Kasara Ghat', 'Hubs on the Mumbai Naka / Gonde–Vilholi side'],
              ['Pune, Sinnar, Shirdi', 'Pune–Nashik Highway via Sinnar', 'Hubs on the Nashik Road / Shinde side'],
              ['Gujarat, Peth, Dindori', 'Peth Road and Dindori Road', 'Hubs on the Peth / Dindori approach'],
              ['Dhule, Malegaon, Indore', 'Agra Road via Ozar', 'Hubs on the Adgaon / Ozar side'],
              ['Chh. Sambhajinagar, Yeola', 'Aurangabad Road', 'Hubs on the Aurangabad Road approach'],
              ['Trimbakeshwar side', 'Trimbak Road', 'Hubs outside Trimbak town and on Trimbak Road'],
            ]}
          />
        </Block>

        <Block id="trimbak" eyebrow="Trimbakeshwar" title="Parking at Trimbakeshwar">
          <p>
            Trimbak is a small temple town in a valley, so space is very limited. Vehicles are usually stopped several
            kilometres outside town on peak days, with shuttles and walking routes to the Jyotirlinga temple and Kushavarta
            Tirtha. For the Shaiva Amrit Snan on 12 September 2027, plan to park early and walk.
          </p>
        </Block>

        <Block id="rules" eyebrow="Do's and don'ts" title="Parking Rules and Tips">
          <TipList
            items={[
              'Park only in designated parking areas. Vehicles on roadsides may be towed.',
              'Never block emergency routes, ambulance lanes or procession routes.',
              'Save your parking hub name, gate and row number with a photo on your phone.',
              'Keep valuables out of sight and lock your vehicle; carry the key with you.',
              'Note the last shuttle time back to your hub before you set off for the ghats.',
              'Carry water and snacks; queues at shuttle points can be long on snan days.',
            ]}
          />
          <Callout tone="red" icon="alert" title="Snan days are different">
            From the evening before each Amrit Snan, heavy vehicle bans, one-way systems and road closures apply across
            Nashik. If possible, reach Nashik a day early and avoid driving on the snan day itself.
          </Callout>
        </Block>

        <Block id="two-wheelers" eyebrow="Other vehicles" title="Two-Wheelers, Taxis and Buses">
          <p>
            Two-wheelers usually get separate parking zones closer to the city, but they are also stopped from entering the
            ghat area on peak days. <strong>Taxis and private buses</strong> drop passengers at designated drop points and
            must then move to their own parking grounds. Tour operators should check the commercial vehicle plan before
            booking.
          </p>
        </Block>
      </ArticleLayout>
      <RelatedPages
        items={[
          { title: 'How to Reach Nashik', text: 'Trains, flights, highways and buses.', href: '/how-to-reach', image: '/images/pages/highway.jpg' },
          { title: 'Car Rental', text: 'Hire a car with a local driver.', href: '/services/car-rental', image: '/images/categories/car.jpg' },
          { title: 'Safety & Emergency', text: 'Helplines and crowd safety tips.', href: '/emergency', image: '/images/pages/kumbh-crowd.jpg' },
        ]}
      />
    </>
  );
}
