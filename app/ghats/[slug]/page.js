// import Link from 'next/link';
// import { notFound } from 'next/navigation';
// import PageHero from '@/components/PageHero';
// import JsonLd from '@/components/JsonLd';
// import { GhatCard } from '@/components/Cards';
// import { getGhat, getGhats } from '@/lib/api';
// import { buildMetadata, absoluteUrl } from '@/lib/seo';

// export const revalidate = 600;

// export async function generateStaticParams() {
//   const all = await getGhats();
//   return all.map((g) => ({ slug: g.slug }));
// }

// export async function generateMetadata({ params }) {
//   const item = await getGhat(params.slug);
//   if (!item) return { title: 'Not found', robots: { index: false } };
//   return buildMetadata({
//     title: `${item.name}, Nashik: Kumbh Mela Ghat Guide`,
//     description: item.summary,
//     path: `/ghats/${item.slug}`,
//     image: item.image && item.image.endsWith('.svg') ? undefined : item.image,
//   });
// }

// export default async function GhatPage({ params }) {
//   const item = await getGhat(params.slug);
//   if (!item) notFound();
//   const others = (await getGhats()).filter((g) => g.slug !== item.slug).slice(0, 4);

//   const schema = {
//     '@context': 'https://schema.org',
//     '@type': 'Place',
//     name: item.name,
//     description: item.summary,
//     image: item.image ? absoluteUrl(item.image) : undefined,
//     url: absoluteUrl(`/ghats/${item.slug}`),
//     address: { '@type': 'PostalAddress', addressLocality: 'Nashik', addressRegion: 'Maharashtra', addressCountry: 'IN' },
//   };

//   return (
//     <>
//       <JsonLd data={schema} />
//       <PageHero
//         eyebrow="Sacred Ghat"
//         title={item.name}
//         intro={item.summary}
//         image={item.image}
//         imageAlt={item.name}
//         crumbs={[
//           { name: 'Pooja Ghats', path: '/ghats' },
//           { name: item.name, path: `/ghats/${item.slug}` },
//         ]}
//       />
//       <section className="section section--cream">
//         <div className="container container--narrow">
//           {item.body.map((p, i) => (
//             <p key={i} className="prose">{p}</p>
//           ))}
//           <div className="btn-row">
//             <a
//               className="btn btn--primary"
//               href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapsQuery || item.name)}`}
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               Get Directions
//             </a>
//             <Link href="/amrit-snan" className="btn btn--outline">Amrit Snan dates</Link>
//           </div>
//         </div>
//       </section>
//       <section className="section section--white">
//         <div className="container">
//           <h2 className="h3">Other sacred ghats</h2>
//           <div className="grid grid--2">
//             {others.map((g) => (
//               <GhatCard key={g.slug} item={g} />
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import GhatDetailPage from "./ghatDetailPage";
import { getGhat, getGhats } from "@/lib/api";
import { buildMetadata, absoluteUrl } from "@/lib/seo";

export const revalidate = 600;

export async function generateStaticParams() {
  const all = await getGhats();
  return all.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = await getGhat(slug);
  if (!item) return { title: "Not found", robots: { index: false } };

  return buildMetadata({
    title: `${item.name}, Nashik: Kumbh Mela Ghat Guide`,
    description: item.summary,
    path: `/ghats/${item.slug}`,
    image: item.image && item.image.endsWith(".svg") ? undefined : item.image,
  });
}

export default async function GhatPage({ params }) {
  const { slug } = await params;
  const allGhats = await getGhats();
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
      addressLocality: "Nashik",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Sacred Ghat"
        title={item.name}
        intro={item.summary}
        image={item.image}
        imageAlt={item.name}
        crumbs={[
          { name: "Pooja Ghats", path: "/ghats" },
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
