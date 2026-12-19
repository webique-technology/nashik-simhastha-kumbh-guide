import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { ArticleLayout, Block, Callout, FactGrid, RelatedPages, TipList } from '@/components/Content';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Akhadas of Kumbh Mela: The 13 Akhadas, Naga Sadhus & Shahi Snan Order',
  description:
    'Meet the 13 akhadas of the Kumbh Mela: Shaiva (Sanyasi), Vaishnav (Bairagi) and Udasin orders, Naga sadhus, how akhadas are organised and where they bathe at Nashik and Trimbakeshwar.',
  path: '/akhadas',
});

const TOC = [
  { id: 'what', label: 'What is an akhada?' },
  { id: 'list', label: 'The 13 akhadas' },
  { id: 'structure', label: 'How akhadas are organised' },
  { id: 'naga', label: 'Naga sadhus' },
  { id: 'nashik', label: 'Akhadas in Nashik' },
  { id: 'etiquette', label: 'Visiting etiquette' },
];

const AKHADAS = [
  { name: 'Shri Panch Dashnam Juna Akhada', sect: 'Shaiva · Sanyasi', color: '#B84A08', text: 'The largest akhada, known for its great numbers of Naga sadhus.' },
  { name: 'Shri Panchayati Akhada Niranjani', sect: 'Shaiva · Sanyasi', color: '#B84A08', text: 'One of the most prominent Shaiva orders, known for learned ascetics.' },
  { name: 'Shri Panchayati Akhada Mahanirvani', sect: 'Shaiva · Sanyasi', color: '#B84A08', text: 'An ancient Dashnami order with a long tradition at the Kumbh.' },
  { name: 'Shri Panch Atal Akhada', sect: 'Shaiva · Sanyasi', color: '#B84A08', text: 'A Dashnami akhada closely associated with Mahanirvani.' },
  { name: 'Shri Tapo Nidhi Anand Akhada', sect: 'Shaiva · Sanyasi', color: '#B84A08', text: 'A Shaiva order allied with Niranjani in the processions.' },
  { name: 'Shri Panch Dashnam Awahan Akhada', sect: 'Shaiva · Sanyasi', color: '#B84A08', text: 'An old Dashnami order that marches with Juna Akhada.' },
  { name: 'Shri Panch Agni Akhada', sect: 'Shaiva · Brahmachari', color: '#B84A08', text: 'An order of brahmacharis who tend the sacred fire.' },
  { name: 'Shri Digambar Ani Akhada', sect: 'Vaishnav · Bairagi', color: '#1F6AA3', text: 'A leading Vaishnav order devoted to Lord Rama.' },
  { name: 'Shri Nirvani Ani Akhada', sect: 'Vaishnav · Bairagi', color: '#1F6AA3', text: 'A Vaishnav Bairagi order known for its wrestling tradition.' },
  { name: 'Shri Panch Nirmohi Ani Akhada', sect: 'Vaishnav · Bairagi', color: '#1F6AA3', text: 'A historic Vaishnav order of Ramanandi sadhus.' },
  { name: 'Shri Panchayati Bada Udasin Akhada', sect: 'Udasin', color: '#1F7A4F', text: 'Followers of Sri Chand, son of Guru Nanak Dev.' },
  { name: 'Shri Panchayati Naya Udasin Akhada', sect: 'Udasin', color: '#1F7A4F', text: 'A later Udasin order with its own camp and procession.' },
  { name: 'Shri Nirmal Panchayati Akhada', sect: 'Nirmal', color: '#7A1F2B', text: 'Scholars of the Sikh tradition who join the Kumbh processions.' },
];

export default function AkhadasPage() {
  return (
    <>
      <PageHero
        eyebrow="About Kumbh · Akhadas"
        title="The Akhadas of the Kumbh Mela"
        intro="The ancient monastic orders whose saints, Naga sadhus and processions lead the Amrit Snan at Nashik and Trimbakeshwar."
        image="/images/pages/sadhus.jpg"
        imageAlt="Naga sadhus at the Kumbh Mela"
        crumbs={[
          { name: 'About Kumbh', path: '/about-kumbh' },
          { name: 'Akhadas', path: '/akhadas' },
        ]}
        meta={['13 recognised akhadas', 'Shaiva · Vaishnav · Udasin', 'Lead every Amrit Snan']}
      />
      <ArticleLayout toc={TOC}>
        <Block id="what" eyebrow="Orders of ascetics" title="What is an Akhada?">
          <p>
            An <strong>akhada</strong> is a monastic order of sadhus. The word originally meant a wrestling arena, a reminder
            that many orders were trained to protect dharma and pilgrims in earlier centuries. Today the akhadas are
            spiritual institutions with their own deities, flags, traditions and leaders.
          </p>
          <p>
            The recognised akhadas are represented by the <strong>Akhil Bharatiya Akhada Parishad</strong>, which coordinates
            with the authorities on camps, processions and the order of the royal baths.
          </p>
          <FactGrid
            items={[
              { icon: 'om', value: '7', label: 'Shaiva (Sanyasi) akhadas, devotees of Lord Shiva' },
              { icon: 'sun', value: '3', label: 'Vaishnav (Bairagi) akhadas, devotees of Lord Vishnu and Rama' },
              { icon: 'star', value: '3', label: 'Udasin and Nirmal akhadas' },
            ]}
          />
        </Block>

        <section className="block">
          <div id="list" className="anchor" />
          <p className="eyebrow">The orders</p>
          <h2 className="block__title">The 13 Akhadas</h2>
          <div className="grid grid--3" style={{ marginTop: 10 }}>
            {AKHADAS.map((a, i) => (
              <Reveal key={a.name} delay={(i % 3) * 0.06}>
                <article className="akhada" style={{ '--a-color': a.color }}>
                  <span className="akhada__sect">{a.sect}</span>
                  <h3>{a.name}</h3>
                  <p>{a.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <Block id="structure" eyebrow="Leadership" title="How Akhadas are Organised" image="/images/pages/kumbh-crowd.jpg" imageAlt="Kumbh Mela gathering">
          <p>
            Each akhada is led by an <strong>Acharya Mahamandaleshwar</strong>, supported by Mahamandaleshwars, Mahants and
            Shri Mahants. Elected panches manage the order&apos;s camps and property, and Kotwals keep discipline during the
            processions.
          </p>
          <p>
            Every akhada carries its <strong>ishta devta</strong> (presiding deity), its flag (dharma dhwaja) and sacred
            weapons in the Shahi Snan procession, often with elephants, horses, chariots and bands.
          </p>
        </Block>

        <Block id="naga" eyebrow="Warrior ascetics" title="Naga Sadhus">
          <p>
            <strong>Naga sadhus</strong> are ascetics who have renounced all possessions, often including clothing, and smear
            their bodies with sacred ash (<em>vibhuti</em>). They belong mainly to the Shaiva akhadas and are initiated in
            special ceremonies held during the Kumbh.
          </p>
          <p>
            The sight of thousands of Naga sadhus running into the river at the first light of an Amrit Snan is one of the
            most powerful moments of the entire Mela.
          </p>
        </Block>

        <Block id="nashik" eyebrow="Two snan sites" title="Akhadas in Nashik and Trimbakeshwar">
          <p>
            At the Nashik Simhastha the akhadas divide between two places. The <strong>Vaishnav akhadas</strong> set up camp
            at <strong>Tapovan and Sadhugram in Nashik</strong> and bathe at Ramkund. The <strong>Shaiva akhadas</strong>{' '}
            camp at <strong>Trimbakeshwar</strong> and bathe at Kushavarta Tirtha.
          </p>
          <Callout title="Visiting the camps">
            Akhada camps are open to devotees for darshan and satsang through most of the Mela. Camp layouts are published by
            the Mela authority closer to the dates.
          </Callout>
        </Block>

        <Block id="etiquette" eyebrow="Be respectful" title="Etiquette When Visiting Akhadas">
          <TipList
            items={[
              'Ask permission before photographing sadhus, and respect a “no”.',
              'Dress modestly and remove footwear where asked.',
              'Do not touch sacred objects, fires (dhuni) or weapons.',
              'Keep away from procession routes on Amrit Snan days; never cross the barricades.',
              'Offer dakshina only if you wish to; beware of anyone pressuring you for money.',
            ]}
          />
        </Block>
      </ArticleLayout>
      <RelatedPages
        items={[
          { title: 'What is Amrit Snan?', text: 'The royal bath that the akhadas lead.', href: '/amrit-snan', image: '/images/ghats/ramkund.jpg' },
          { title: 'History of Kumbh', text: 'How the akhada system and Kumbh developed.', href: '/history', image: '/images/pages/kumbh-crowd.jpg' },
          { title: 'Tapovan', text: 'Where Vaishnav sadhus camp in Nashik.', href: '/attractions/tapovan', image: '/images/attractions/tapovan.jpg' },
        ]}
      />
    </>
  );
}
