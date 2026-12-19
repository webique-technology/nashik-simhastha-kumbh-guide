import JsonLd from "@/components/JsonLd";
import {
  HeroSection,
  SponsorStrip,
  QuickNav,
  Ticker,
  CategoryGroups,
  SnanSection,
  AboutSection,
  StorySection,
  StatsBand,
  AttractionsSection,
  GhatsSection,
  PlanSection,
  QrSection,
  BlogSection,
  FaqSection,
} from "@/components/HomeSections";
import {
  getAttractions,
  getFaqs,
  getGhats,
  getGroupsWithCategories,
  getSnanDates,
  getSponsors,
} from "@/lib/api";
import posts from "@/data/blog.json";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, kumbhEventSchema } from "@/lib/schema";
import HeroSlider2 from "@/components/HeroSlider_2";


export const revalidate = 600;

export const metadata = buildMetadata({
  title: "Nashik Kumbh Mela 2027: Dates, Ghats, Stay & Complete Pilgrim Guide",
  description:
    "Plan your Nashik Simhastha Kumbh Mela 2027 pilgrimage. Amrit Snan dates, verified hotels, pandits in Nashik and Trimbakeshwar, pooja ghats, routes, parking, safety tips and free QR safety bands.",
  path: "/",
  absoluteTitle: true,
});

export default async function HomePage() {
  const [groups, snan, attractions, ghats, faqs, sponsors] = await Promise.all([
    getGroupsWithCategories(),
    getSnanDates(),
    getAttractions(),
    getGhats(),
    getFaqs(),
    getSponsors(),
  ]);
  const topFaqs = faqs.slice(0, 6);
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <JsonLd data={[faqSchema(topFaqs), kumbhEventSchema(snan)]} />
      {/* <HeroSection /> */}
      <HeroSlider2 />
      <SponsorStrip sponsors={sponsors} />
      <Ticker snan={snan} />
      {/* <QuickNav /> */}
      <CategoryGroups groups={groups} />
      {/* <SnanSection snan={snan} /> */}
      <AboutSection />
      <StorySection />
      <StatsBand />
      <AttractionsSection items={attractions} />
      <GhatsSection items={ghats} />
      <PlanSection />
      <QrSection />
      <BlogSection posts={latest} />
      <FaqSection faqs={topFaqs} />
    </>
  );
}
