import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import GhatDetailPage from "./ghatDetailPage";
import { getGhat, getGhats } from "@/lib/api";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { getServerLocale } from "@/lib/i18n-server";
import { createTranslator, getDictionary } from "@/lib/dictionary";

export const revalidate = 600;

export async function generateStaticParams() {
  const all = await getGhats("en");
  return all.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const item = await getGhat(slug, locale);
  if (!item) return { title: t("common.notFound"), robots: { index: false } };

  return buildMetadata({
    title: t("pages.ghatDetail.metaTitle", { name: item.name }),
    description: item.summary,
    path: `/ghats/${item.slug}`,
    image: item.image && item.image.endsWith(".svg") ? undefined : item.image,
    locale,
  });
}

export default async function GhatPage({ params }) {
  const { slug } = await params;
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const allGhats = await getGhats(locale);
  const item = allGhats.find((g) => g.slug === slug);
  if (!item) notFound();

  const others = allGhats.filter((g) => g.slug !== item.slug).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: item.name,
    description: item.summary,
    image: item.image ? absoluteUrl(item.image) : undefined,
    url: absoluteUrl(`/ghats/${item.slug}`),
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
        eyebrow={t("cards.sacredGhat")}
        title={item.name}
        intro={item.summary}
        image={item.image}
        imageAlt={item.name}
        crumbs={[
          { name: t("pages.ghats.crumb"), path: "/ghats" },
          { name: item.name, path: `/ghats/${item.slug}` },
        ]}
      />
      <GhatDetailPage
        ghat={item}
        otherGhats={others}
        totalGhats={allGhats.length}
      />
    </>
  );
}
