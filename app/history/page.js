import PageHero from '@/components/PageHero';
import { ArticleLayout, Block, Callout, FactGrid, RelatedPages, Timeline } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'History of Kumbh Mela: Samudra Manthan to Nashik Simhastha 2027',
  description:
    'The history of the Kumbh Mela: the Samudra Manthan legend, the four sacred sites, historical records from Xuanzang to the Peshwas, and why Nashik hosts the Simhastha Kumbh.',
  path: '/history',
});

const TOC = [
  { id: 'origin', label: 'Samudra Manthan' },
  { id: 'four-sites', label: 'The four sacred sites' },
  { id: 'nashik', label: 'Why Nashik & Trimbakeshwar' },
  { id: 'records', label: 'Historical records' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'modern', label: 'The modern Kumbh' },
];

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="About Kumbh · History"
        title="The History of Kumbh Mela"
        intro="A pilgrimage older than written memory, born of myth, carried by sadhus and renewed every twelve years on the banks of India's holiest rivers."
        image="/images/pages/kumbh-crowd.jpg"
        imageAlt="Pilgrims gathered at a Kumbh Mela"
        crumbs={[
          { name: 'About Kumbh', path: '/about-kumbh' },
          { name: 'History', path: '/history' },
        ]}
        meta={['4 sacred sites', '12-year cycle', 'UNESCO Intangible Heritage (2017)']}
      />
      <ArticleLayout toc={TOC}>
        <Block id="origin" eyebrow="The legend" title="The Mythological Origin: Samudra Manthan" image="/images/pages/sadhus.jpg" imageAlt="Sadhus at the Kumbh Mela">
          <p>
            The story of the Kumbh begins with the <strong>Samudra Manthan</strong>, the churning of the cosmic ocean described
            in the Puranas. The Devas (gods) and Asuras (demons) joined hands to churn the ocean of milk, using Mount Mandara
            as the churning rod and the serpent Vasuki as the rope, in search of <em>Amrit</em>, the nectar of immortality.
          </p>
          <p>
            When Dhanvantari, the divine physician, finally rose from the waters holding the <strong>Kumbh</strong> (pot) of
            Amrit, a fierce struggle broke out over it. To keep it from the Asuras, the pot was carried away across the
            heavens, by Garuda in many tellings.
          </p>
          <p>
            The chase lasted twelve divine days, equal to twelve human years. During it, four drops of Amrit fell to earth,
            and those four places became the sites of the Kumbh Mela.
          </p>
        </Block>

        <Block id="four-sites" eyebrow="Where the drops fell" title="The Four Sacred Sites">
          <p>
            Each Kumbh site sits on a sacred river. The Mela rotates between them roughly every three years, returning to
            each site on a twelve-year cycle set by the positions of Jupiter (Brihaspati), the Sun and the Moon.
          </p>
          <FactGrid
            items={[
              { icon: 'water', value: 'Prayagraj', label: 'Triveni Sangam: Ganga, Yamuna and Saraswati' },
              { icon: 'water', value: 'Haridwar', label: 'River Ganga at Har ki Pauri' },
              { icon: 'water', value: 'Ujjain', label: 'River Shipra, the Simhastha of Madhya Pradesh' },
              { icon: 'water', value: 'Nashik', label: 'River Godavari, Ramkund and Trimbakeshwar' },
            ]}
          />
        </Block>

        <Block id="nashik" eyebrow="Simhastha" title="Why Nashik and Trimbakeshwar?" image="/images/ghats/ramkund.jpg" imageAlt="Ramkund on the Godavari, Nashik" flip>
          <p>
            The Nashik Kumbh is called <strong>Simhastha</strong> because it is held when Jupiter enters the zodiac sign of
            Leo (<em>Simha</em>). The Godavari, revered as <em>Dakshin Ganga</em> (the Ganga of the South), rises in the
            Brahmagiri hills above Trimbakeshwar and flows through Panchavati in Nashik, where Lord Rama, Sita and Lakshman
            are believed to have lived during their exile.
          </p>
          <p>
            Trimbakeshwar is one of the twelve <strong>Jyotirlingas</strong> of Lord Shiva, and the samadhi of Sant
            Nivruttinath stands nearby. That is why the Nashik Kumbh is unique: it is celebrated at two places at once.
          </p>
          <Callout title="Two cities, two traditions">
            Since the Peshwa era, the <strong>Vaishnav akhadas</strong> take their Amrit Snan at Ramkund in Nashik, while
            the <strong>Shaiva and Sanyasi akhadas</strong> bathe at Kushavarta Tirtha in Trimbakeshwar.
          </Callout>
        </Block>

        <Block id="records" eyebrow="From myth to record" title="Historical Records">
          <p>
            The Chinese traveller <strong>Xuanzang</strong> (Hiuen Tsang) described a great bathing festival at Prayag in the
            7th century CE, under King Harshavardhana, where the king gave away his wealth in charity. Many historians see
            this as one of the earliest written accounts of the Kumbh tradition.
          </p>
          <p>
            Tradition credits <strong>Adi Shankaracharya</strong> (8th century CE) with organising the monastic orders and
            encouraging regular gatherings of ascetics at the sacred rivers, which shaped the akhada system seen today.
          </p>
          <p>
            Under the Marathas and Peshwas, the order of bathing at Nashik and Trimbakeshwar was formalised to settle disputes
            between akhadas, an arrangement that still guides the Amrit Snan processions.
          </p>
        </Block>

        <Block id="timeline" eyebrow="At a glance" title="Timeline of the Kumbh">
          <Timeline
            items={[
              { when: 'Ancient', title: 'Samudra Manthan', text: 'Puranic legend of the Amrit pot and the four drops that sanctify the Kumbh sites.' },
              { when: '7th c. CE', title: "Xuanzang's account", text: 'A great bathing and charity festival at Prayag is recorded under King Harsha.' },
              { when: '8th c. CE', title: 'Monastic orders', text: 'Adi Shankaracharya organises ascetic orders that later become the akhadas.' },
              { when: '18th c.', title: 'Peshwa arrangement', text: 'Bathing order is fixed: Vaishnavs at Ramkund, Shaivas at Trimbakeshwar.' },
              { when: '2015', title: 'Nashik Simhastha', text: 'The previous Simhastha Kumbh draws millions to Nashik and Trimbakeshwar.' },
              { when: '2017', title: 'UNESCO recognition', text: 'Kumbh Mela is inscribed on the UNESCO list of Intangible Cultural Heritage.' },
              { when: '2027', title: 'Nashik Simhastha', text: 'Amrit Snan on 2 Aug, 31 Aug and 11–12 Sep 2027 at Nashik and Trimbakeshwar.' },
            ]}
          />
        </Block>

        <Block id="modern" eyebrow="Today" title="The Modern Kumbh">
          <p>
            Today the Kumbh Mela is the largest peaceful gathering of people on Earth. In 2017 UNESCO inscribed it on the
            Representative List of the Intangible Cultural Heritage of Humanity. The Nashik Simhastha of 2027 is expected to
            draw crores of pilgrims, supported by temporary cities of tents, roads, health camps and security systems.
          </p>
          <p>
            For the next Nashik Simhastha after 2027, pilgrims will have to wait another twelve years, until around 2039. That
            is what makes every Simhastha a once-in-a-lifetime journey for many families.
          </p>
        </Block>
      </ArticleLayout>
      <RelatedPages
        items={[
          { title: 'What is Kumbh Mela?', text: 'The meaning, rituals and spiritual purpose of the Kumbh.', href: '/what-is-kumbh-mela', image: '/images/pages/sadhus.jpg' },
          { title: 'Meet the Akhadas', text: 'The 13 akhadas that lead the Amrit Snan processions.', href: '/akhadas', image: '/images/pages/kumbh-crowd.jpg' },
          { title: 'Kumbh Mela 2027 Dates', text: 'Full Amrit Snan schedule and the major Mela dates.', href: '/kumbh-mela-dates', image: '/images/ghats/ganga-ghat.jpg' },
        ]}
      />
    </>
  );
}
