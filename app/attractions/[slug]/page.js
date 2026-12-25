import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { AttractionCard } from "@/components/Cards";
import AttractionDetailedPage from "./AttractionDetailedPage";
import { getAttraction, getAttractions } from "@/lib/api";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { getServerLocale } from "@/lib/i18n-server";
import { createTranslator, getDictionary } from "@/lib/dictionary";

export const revalidate = 600;

export async function generateStaticParams() {
  const all = await getAttractions("en");
  return all.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const item = await getAttraction(slug, locale);
  if (!item) return { title: t("common.notFound"), robots: { index: false } };

  return buildMetadata({
    title: t("pages.attractionDetail.metaTitle", { name: item.name }),
    description: item.summary,
    path: `/attractions/${item.slug}`,
    image: item.image && item.image.endsWith(".svg") ? undefined : item.image,
    locale,
  });
}

export default async function AttractionPage({ params }) {
  const { slug } = await params;
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const allAttractions = await getAttractions(locale);
  const item = allAttractions.find((a) => a.slug === slug);
  if (!item) notFound();

  const others = allAttractions.filter((a) => a.slug !== item.slug).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: item.name,
    description: item.summary,
    image: item.image ? absoluteUrl(item.image) : undefined,
    url: absoluteUrl(`/attractions/${item.slug}`),
    touristType:
      item.category === "trek" || item.category === "fort"
        ? "Trekkers & Pilgrims"
        : "Pilgrims",
    address: {
      "@type": "PostalAddress",
      addressLocality: t("schema.nashik"),
      addressRegion: t("schema.maharashtra"),
      addressCountry: "IN",
    },
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow={item.badge || t("pages.attractionDetail.eyebrowFallback")}
        title={item.name}
        intro={item.summary}
        image={item.image}
        imageAlt={item.name}
        crumbs={[
          { name: t("pages.attractions.crumb"), path: "/attractions" },
          { name: item.name, path: `/attractions/${item.slug}` },
        ]}
      />

      <AttractionDetailedPage attraction={item} />

      <section className="section section--white">
        <div className="container">
          <h2 className="h3">{t("pages.attractionDetail.morePlaces")}</h2>
          <div className="grid grid--3">
            {others.map((a) => (
              <AttractionCard key={a.slug} item={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
