import PageHero from '@/components/PageHero';
import { ArticleLayout, Block, Callout, FactGrid, RelatedPages, TipList } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'What is Kumbh Mela? Meaning, Types, Rituals and Nashik Simhastha',
  description:
    'What is the Kumbh Mela? The meaning of the word Kumbh, the types of Kumbh (Maha, Purna, Ardh and Simhastha), its rituals, and what to expect at the Nashik Kumbh Mela 2027.',
  path: '/what-is-kumbh-mela',
});

const TOC = [
  { id: 'meaning', label: 'Meaning of Kumbh' },
  { id: 'types', label: 'Types of Kumbh' },
  { id: 'rituals', label: 'Rituals and experiences' },
  { id: 'who', label: 'Who comes to the Kumbh' },
  { id: 'nashik-2027', label: 'Nashik Kumbh 2027' },
];

export default function WhatIsKumbhPage() {
  return (
    <>
      <PageHero
        eyebrow="About Kumbh"
        title="What is Kumbh Mela?"
        intro="The largest peaceful gathering on Earth: a confluence of faith, fire and the sacred rivers of Bharat, held in rotation at four holy cities."
        image="/images/pages/sadhus.jpg"
        imageAlt="Sadhus at the Kumbh Mela"
        crumbs={[
          { name: 'About Kumbh', path: '/about-kumbh' },
          { name: 'What is Kumbh Mela?', path: '/what-is-kumbh-mela' },
        ]}
        meta={['Once every 12 years in Nashik', 'Nashik + Trimbakeshwar', 'Amrit Snan: Aug–Sep 2027']}
      />
      <ArticleLayout toc={TOC}>
        <Block id="meaning" eyebrow="The word" title="The Meaning of Kumbh Mela">
          <p>
            <strong>Kumbh</strong> means a pot or pitcher, recalling the pot of Amrit (nectar of immortality) that emerged
            during the Samudra Manthan. <strong>Mela</strong> means a fair or gathering. Together, the Kumbh Mela is the
            &ldquo;festival of the sacred pitcher&rdquo;, a gathering at the four places where drops of Amrit are believed to
            have fallen.
          </p>
          <p>
            Pilgrims come to take a holy dip in the river during auspicious planetary alignments. Bathing at these moments is
            believed to wash away sins and help the soul toward <em>moksha</em>, liberation from the cycle of birth and death.
          </p>
        </Block>

        <Block id="types" eyebrow="Many forms" title="Types of Kumbh Mela">
          <FactGrid
            items={[
              { icon: 'star', value: 'Maha Kumbh', label: 'Prayagraj, once every 144 years (after 12 Purna Kumbhs)' },
              { icon: 'sun', value: 'Purna Kumbh', label: 'Every 12 years at each of the four sites' },
              { icon: 'calendar', value: 'Ardh Kumbh', label: 'Every 6 years at Prayagraj and Haridwar' },
              { icon: 'om', value: 'Simhastha', label: 'Nashik and Ujjain, when Jupiter is in Leo (Simha)' },
            ]}
          />
          <p style={{ marginTop: 18 }}>
            The Nashik Kumbh is a <strong>Simhastha Kumbh</strong>. It is held when Jupiter enters Leo, and it is the only
            Kumbh celebrated at two places together: the Godavari ghats of Nashik and the Kushavarta Tirtha of Trimbakeshwar.
          </p>
        </Block>

        <Block id="rituals" eyebrow="What happens" title="Rituals and Experiences" image="/images/ghats/ramkund.jpg" imageAlt="Pilgrims at Ramkund ghat in Nashik">
          <TipList
            icon="om"
            items={[
              { title: 'Amrit Snan (Shahi Snan):', text: 'the royal bath, led by the akhadas in grand processions on fixed dates.' },
              { title: 'Holy dip:', text: 'householder pilgrims bathe at the ghats after the akhadas, on snan and parvakal days.' },
              { title: 'Puja and daan:', text: 'rituals by pandits, charity, pind daan and offerings to ancestors at the ghats.' },
              { title: 'Satsang and pravachan:', text: 'spiritual discourses by saints in the akhada camps.' },
              { title: 'Goda Aarti:', text: 'evening lamp worship of the Godavari, with diyas floating on the river.' },
              { title: 'Darshan:', text: 'visiting Trimbakeshwar Jyotirlinga, Kalaram Mandir and the temples of Panchavati.' },
            ]}
          />
        </Block>

        <Block id="who" eyebrow="The people" title="Who Comes to the Kumbh?">
          <p>
            The Kumbh brings together <strong>Naga sadhus</strong> who renounce all possessions, <strong>akhadas</strong>
            (monastic orders) of the Shaiva, Vaishnava and Udasin traditions, kalpavasis who stay for the whole Mela, and
            crores of ordinary families from every corner of India and the world.
          </p>
          <p>
            Nashik also welcomes travellers, photographers and researchers. All visitors are welcome, but please respect the
            rituals, ask before photographing sadhus, and follow the instructions of officials at the ghats.
          </p>
        </Block>

        <Block id="nashik-2027" eyebrow="This Simhastha" title="Nashik Kumbh Mela 2027 at a Glance">
          <FactGrid
            items={[
              { icon: 'flag', value: '31 Oct 2026', label: 'Dhwajarohan (flag hoisting) opens the Simhastha' },
              { icon: 'calendar', value: '2 Aug 2027', label: 'First Amrit Snan, Ramkund' },
              { icon: 'calendar', value: '31 Aug 2027', label: 'Second Amrit Snan, Ramkund' },
              { icon: 'calendar', value: '11–12 Sep', label: 'Third Amrit Snan, Nashik and Trimbakeshwar' },
            ]}
          />
          <Callout title="Always confirm official dates">
            Dates on this site follow the published Simhastha schedule. Timings can change, so check official government
            sources before you travel.
          </Callout>
        </Block>
      </ArticleLayout>
      <RelatedPages
        items={[
          { title: 'History of Kumbh Mela', text: 'From Samudra Manthan to the modern Simhastha.', href: '/history', image: '/images/pages/kumbh-crowd.jpg' },
          { title: 'What is Amrit Snan?', text: 'The royal bath, its order and how to take part safely.', href: '/amrit-snan', image: '/images/ghats/ganga-ghat.jpg' },
          { title: 'Pooja Ghats of Nashik', text: 'Ramkund, Kapila, Tapovan and other sacred ghats.', href: '/ghats', image: '/images/ghats/goda-park-ghat.jpg' },
        ]}
      />
    </>
  );
}
