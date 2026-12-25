import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { FaqSection } from "@/components/HomeSections";
import { Block, FactGrid, LinkCards, SectionShell } from "@/components/Content";
import { getFaqs } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { getServerLocale } from "@/lib/i18n-server";
import { createTranslator, getDictionary } from "@/lib/dictionary";

export const revalidate = 3600;

export async function generateMetadata() {
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  return buildMetadata({
    title: t("pages.aboutKumbh.metaTitle"),
    description: t("pages.aboutKumbh.metaDescription"),
    path: "/about-kumbh",
    locale,
  });
}

export default async function AboutKumbhPage() {
  const locale = getServerLocale();
  const dict = getDictionary(locale);
  const t = createTranslator(dict);
  const p = dict.pages.aboutKumbh;
  const faqs = await getFaqs(locale);
  const top = faqs.slice(0, 6);

  return (
    <>
      <JsonLd data={faqSchema(top)} />
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image="/images/pages/kumbh-crowd.jpg"
        imageAlt={p.imageAlt}
        crumbs={[{ name: p.crumb, path: "/about-kumbh" }]}
        meta={p.meta}
      />

      <section className="section section--cream section--tight">
        <div className="container">
          <Block eyebrow={p.overviewEyebrow} title={p.overviewTitle}>
            {p.overviewBody.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <FactGrid items={p.facts} />
          </Block>
        </div>
      </section>

      <SectionShell tone="white" eyebrow={p.understandEyebrow} title={p.understandTitle}>
        <LinkCards items={p.storyCards} />
      </SectionShell>

      <SectionShell id="locations" tone="cream" eyebrow={p.locationsEyebrow} title={p.locationsTitle}>
        <LinkCards items={p.locationCards} />
      </SectionShell>

      <FaqSection faqs={top} />
    </>
  );
}
