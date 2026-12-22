import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { AttractionCard } from "@/components/Cards";
import AttractionDetailedPage from "./AttractionDetailedPage";
import { getAttraction, getAttractions } from "@/lib/api";
import { buildMetadata, absoluteUrl } from "@/lib/seo";

export const revalidate = 600;

export async function generateStaticParams() {
  const all = await getAttractions();
  return all.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = await getAttraction(slug);
  if (!item) return { title: "Not found", robots: { index: false } };

  return buildMetadata({
    title: `${item.name}, Nashik: Guide, Distance & Directions`,
    description: item.summary,
    path: `/attractions/${item.slug}`,
    image: item.image && item.image.endsWith(".svg") ? undefined : item.image,
  });
}

export default async function AttractionPage({ params }) {
  const { slug } = await params;
  const allAttractions = await getAttractions();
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
      addressLocality: "Nashik",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow={
          item.category
            ? item.category.charAt(0).toUpperCase() + item.category.slice(1)
            : "Attraction"
        }
        title={item.name}
        intro={item.summary}
        image={item.image}
        imageAlt={item.name}
        crumbs={[
          { name: "Attractions", path: "/attractions" },
          { name: item.name, path: `/attractions/${item.slug}` },
        ]}
      />

      <AttractionDetailedPage attraction={item} />

      <section className="section section--white">
        <div className="container">
          <h2 className="h3">More places to visit</h2>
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
