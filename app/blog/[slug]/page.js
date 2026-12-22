// import { notFound } from 'next/navigation';
// import PageHero from '@/components/PageHero';
// import PostCard, { formatDate } from '@/components/PostCard';
// import JsonLd from '@/components/JsonLd';
// import { SectionShell } from '@/components/Content';
// import posts from '@/data/blog.json';
// import { absoluteUrl, buildMetadata } from '@/lib/seo';
// import { SITE } from '@/lib/site';

// export function generateStaticParams() {
//   return posts.map((p) => ({ slug: p.slug }));
// }

// export function generateMetadata({ params }) {
//   const post = posts.find((p) => p.slug === params.slug);
//   if (!post) return { title: 'Not found', robots: { index: false } };
//   return buildMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, image: post.image, type: 'article' });
// }

// export default function PostPage({ params }) {
//   const post = posts.find((p) => p.slug === params.slug);
//   if (!post) notFound();
//   const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

//   return (
//     <>
//       <JsonLd
//         data={{
//           '@context': 'https://schema.org',
//           '@type': 'Article',
//           headline: post.title,
//           description: post.excerpt,
//           datePublished: post.date,
//           image: absoluteUrl(post.image),
//           mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
//           publisher: { '@type': 'Organization', name: SITE.name },
//         }}
//       />
//       <PageHero
//         eyebrow={post.category}
//         title={post.title}
//         intro={post.excerpt}
//         image={post.image}
//         imageAlt={post.title}
//         crumbs={[
//           { name: 'Blog', path: '/blog' },
//           { name: post.title, path: `/blog/${post.slug}` },
//         ]}
//         meta={[formatDate(post.date), `${post.readMins} min read`]}
//       />
//       <section className="section section--cream section--tight">
//         <div className="container container--narrow">
//           <article className="post-body prose-rich">
//             {post.sections.map((s) => (
//               <div key={s.heading}>
//                 <h2>{s.heading}</h2>
//                 {s.body.map((p, i) => (
//                   <p key={i}>{p}</p>
//                 ))}
//               </div>
//             ))}
//           </article>
//         </div>
//       </section>
//       <SectionShell tone="white" eyebrow="Keep reading" title="More from the Blog">
//         <div className="grid grid--3">
//           {more.map((p) => (
//             <PostCard key={p.slug} post={p} />
//           ))}
//         </div>
//       </SectionShell>
//     </>
//   );
// }

import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import PostCard, { formatDate } from "@/components/PostCard";
import JsonLd from "@/components/JsonLd";
import { SectionShell } from "@/components/Content";
import BlogDetailPage from "./blogDetailPage";
import posts from "@/data/blog.json";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Not found", robots: { index: false } };
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
  });
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          image: absoluteUrl(post.image),
          mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
          publisher: { "@type": "Organization", name: SITE.name },
        }}
      />

      <PageHero
        eyebrow={post.category}
        title={post.title}
        intro={post.excerpt}
        image={post.image}
        imageAlt={post.title}
        crumbs={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
        meta={[formatDate(post.date), `${post.readMins} min read`]}
      />

      {/* Dynamic Blog Detail Component */}
      <BlogDetailPage data={post} />

      <SectionShell
        tone="white"
        eyebrow="Keep reading"
        title="More from the Blog"
      >
        <div className="grid grid--3">
          {more.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </SectionShell>
    </>
  );
}
