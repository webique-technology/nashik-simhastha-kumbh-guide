import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { FaqSection } from "@/components/HomeSections";
import { Block, FactGrid, LinkCards, SectionShell } from "@/components/Content";
import { getFaqs } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "About Nashik Kumbh Mela 2027: Festival Overview",
  description:
    "Festival overview of the Nashik Simhastha Kumbh Mela 2027: what it is, its history, Amrit Snan dates, the akhadas, the key locations of Nashik and Trimbakeshwar, and how to plan your visit.",
  path: "/about-kumbh",
});

export default async function AboutKumbhPage() {
  const faqs = await getFaqs();
  const top = faqs.slice(0, 6);
  return (
    <>
      <JsonLd data={faqSchema(top)} />
      <PageHero
        eyebrow="About Kumbh · Festival Overview"
        title="Nashik Simhastha Kumbh Mela 2027"
        intro="A once-in-twelve-years confluence of faith, fire and the sacred Godavari, celebrated at Nashik and Trimbakeshwar."
        image="/images/pages/kumbh-crowd.jpg"
        imageAlt="Pilgrims at a Kumbh Mela"
        crumbs={[{ name: "About Kumbh", path: "/about-kumbh" }]}
        meta={["Once in 12 years", "Godavari River", "Amrit Snan Aug–Sep 2027"]}
      />

      <section className="section section--cream section--tight">
        <div className="container">
          <Block eyebrow="Overview" title="Where Heaven Touches the Godavari">
            <p>
              The Nashik Kumbh Mela 2027 is called <strong>Simhastha</strong>{" "}
              because it is held when Jupiter enters the Leo (Simha) zodiac. It
              is one of the four great Kumbh gatherings of India, alongside
              Prayagraj, Haridwar and Ujjain, and it returns to the banks of the
              Godavari once every twelve years.
            </p>
            <p>
              According to scripture, when the celestial pot of <em>Amrit</em>{" "}
              was carried across the heavens, four drops fell to earth, and
              Nashik is one of those places. Bathing in the Godavari during the
              auspicious window is believed to free the soul from the cycle of
              birth and death.
            </p>
            <FactGrid
              items={[
                {
                  icon: "flag",
                  value: "31 Oct 2026",
                  label: "Simhastha begins (Dhwajarohan)",
                },
                {
                  icon: "calendar",
                  value: "3 Amrit Snans",
                  label: "2 Aug, 31 Aug, 11–12 Sep 2027",
                },
                {
                  icon: "map",
                  value: "2 cities",
                  label: "Nashik and Trimbakeshwar",
                },
                {
                  icon: "users",
                  value: "Crores",
                  label: "Pilgrims expected from India and abroad",
                },
              ]}
            />
          </Block>
        </div>
      </section>

      <SectionShell
        tone="white"
        eyebrow="Understand the Kumbh"
        title="Begin With the Story"
      >
        <LinkCards
          items={[
            {
              title: "What is Kumbh Mela?",
              text: "The meaning, types of Kumbh and what happens at the Mela.",
              href: "/what-is-kumbh-mela",
              image: "/images/pages/sadhus.jpg",
              kicker: "Basics",
            },
            {
              title: "History of Kumbh",
              text: "From the Samudra Manthan to the modern Simhastha.",
              href: "/history",
              image: "/images/pages/kumbh-crowd.jpg",
              kicker: "History",
            },
            {
              title: "Kumbh Mela Dates",
              text: "Amrit Snan schedule and the full Mela calendar.",
              href: "/kumbh-mela-dates",
              image: "/images/ghats/ganga-ghat.jpg",
              kicker: "Dates",
            },
            {
              title: "What is Amrit Snan?",
              text: "The royal bath, its order and how to join safely.",
              href: "/amrit-snan",
              image: "/images/ghats/ramkund.jpg",
              kicker: "Rituals",
            },
            {
              title: "The Akhadas",
              text: "The 13 orders of sadhus who lead the processions.",
              href: "/akhadas",
              image: "/images/attractions/tapovan.jpg",
              kicker: "Saints",
            },
            {
              title: "Pooja Ghats",
              text: "Ramkund, Kapila, Tapovan and the sacred ghats.",
              href: "/ghats",
              image: "/images/ghats/goda-park-ghat.jpg",
              kicker: "Key locations",
            },
          ]}
        />
      </SectionShell>

      <SectionShell
        id="locations"
        tone="cream"
        eyebrow="Key locations"
        title="The Sacred Geography"
      >
        <LinkCards
          items={[
            {
              title: "Ramkund, Panchavati",
              text: "The holiest ghat of Nashik and the Vaishnav Amrit Snan site.",
              href: "/attractions/ramkund",
              image: "/images/attractions/ramkund.jpg",
            },
            {
              title: "Trimbakeshwar",
              text: "Jyotirlinga temple and Kushavarta Tirtha, the Shaiva snan site.",
              href: "/attractions/trimbakeshwar-temple",
              image: "/images/attractions/trimbakeshwar-temple.jpg",
            },
            {
              title: "Tapovan",
              text: "Forest of penance where the Vaishnav akhadas camp.",
              href: "/attractions/tapovan",
              image: "/images/attractions/tapovan.jpg",
            },
          ]}
        />
      </SectionShell>

      <FaqSection faqs={top} />
    </>
  );
}
