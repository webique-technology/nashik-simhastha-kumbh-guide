import JsonLd from "@/components/JsonLd";
import {
  SponsorStrip,
  Ticker,
  CategoryGroups,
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
  getPosts,
  getSnanDates,
  getSponsors,
} from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, kumbhEventSchema } from "@/lib/schema";
import { getServerLocale } from "@/lib/i18n-server";
import { createTranslator, getDictionary } from "@/lib/dictionary";
import HeroSlider2 from "@/components/HeroSlider_2";

export const revalidate = 600;

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t("pages.home.metaTitle"),
    description: t("pages.home.metaDescription"),
    path: "/",
    absoluteTitle: true,
    locale,
  });
}

export default async function HomePage() {
  const locale = getServerLocale();
  const [groups, snan, attractions, ghats, faqs, sponsors, posts] = await Promise.all([
    getGroupsWithCategories(locale),
    getSnanDates(locale),
    getAttractions(locale),
    getGhats(locale),
    getFaqs(locale),
    getSponsors(locale),
    getPosts(locale),
  ]);
  const topFaqs = faqs.slice(0, 6);
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <JsonLd data={[faqSchema(topFaqs), kumbhEventSchema(snan, locale)]} />
      <HeroSlider2 />
      <SponsorStrip sponsors={sponsors} />
      <Ticker snan={snan} />
      <CategoryGroups groups={groups} />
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
