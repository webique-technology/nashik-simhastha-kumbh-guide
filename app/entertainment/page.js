import PageHero from '@/components/PageHero';
import { CtaBand, LinkCards, SectionShell, TipList } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Entertainment in Nashik: Vineyards, Misal, Parks & Things to Do',
  description:
    'Things to do in Nashik beyond the Kumbh: vineyard tours, famous misal points, Dadasaheb Phalke Smarak, Pandavleni caves, boating, trekking, shopping and family-friendly parks.',
  path: '/entertainment',
});

const IDEAS = [
  { title: 'Vineyard tours', kicker: 'India’s wine capital', text: 'Nashik grows most of India’s wine grapes. Tour the vineyards on Gangapur and Dindori roads.', href: '/attractions/sula-vineyards', image: '/images/attractions/sula-vineyards.jpg' },
  { title: 'Misal pav trail', kicker: 'Food', text: 'Spicy Nashik misal is a must. Try it with pav, curd and a cup of cutting chai.', href: '/services/restaurant', image: '/images/categories/restaurant.jpg' },
  { title: 'Pandavleni Caves', kicker: 'Heritage', text: 'Ancient Buddhist rock-cut caves on Trirashmi hill with sweeping views.', href: '/attractions/pandavleni-caves', image: '/images/attractions/pandavleni-caves.jpg' },
  { title: 'Treks & forts', kicker: 'Adventure', text: 'Harihar, Anjaneri and Kalsubai are classic Sahyadri treks near Nashik.', href: '/attractions/harihar-fort', image: '/images/attractions/harihar-fort.jpg' },
  { title: 'Bhandardara & Igatpuri', kicker: 'Nature', text: 'Lakes, waterfalls and hill views for a calm day away from the crowds.', href: '/attractions/bhandardara-hill-station', image: '/images/attractions/bhandardara-hill-station.jpg' },
  { title: 'Parks, boating & game zones', kicker: 'Family', text: 'Riverside gardens and boating at Someshwar, plus trampoline parks and game zones for children.', href: '/services/entertainment-in-nashik', image: '/images/attractions/someshwar-temple.jpg' },
];

export default function EntertainmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Explore Nashik · Entertainment"
        title="Entertainment in Nashik"
        intro="Vineyards, misal, ancient caves and Sahyadri treks. Nashik has plenty to enjoy between darshans and snan days."
        image="/images/attractions/sula-vineyards.jpg"
        imageAlt="Vineyards near Nashik"
        crumbs={[
          { name: 'Explore Nashik', path: '/attractions' },
          { name: 'Entertainment', path: '/entertainment' },
        ]}
        meta={['Wine capital of India', 'Famous misal', 'Treks & forts']}
      />
      <SectionShell tone="cream" eyebrow="Things to do" title="Beyond the Ghats">
        <LinkCards items={IDEAS} />
      </SectionShell>
      <SectionShell tone="white" eyebrow="Good to know" title="Plan Your Free Time" narrow>
        <TipList
          items={[
            'Keep leisure trips for non-snan days; roads and attractions get crowded around Amrit Snan dates.',
            'Respect local customs: vineyard visits and alcohol are best kept away from temple areas.',
            'Monsoon (July–September) makes treks slippery; go with a local guide.',
            'Shop for Paithani sarees, brass items and Nashik grapes and raisins as souvenirs.',
          ]}
        />
      </SectionShell>
      <CtaBand
        eyebrow="Make it a complete trip"
        title="Explore all attractions of Nashik"
        text="Temples, forts, hill stations and hidden gems within a short drive of the Mela."
        image="/images/attractions/anjaneri.jpg"
        actions={[
          { label: 'View Attractions', href: '/attractions' },
          { label: 'Tour & Travels', href: '/services/tour-and-travels' },
        ]}
      />
    </>
  );
}
