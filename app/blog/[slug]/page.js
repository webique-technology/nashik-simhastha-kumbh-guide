import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import PostCard from "@/components/PostCard";
import JsonLd from "@/components/JsonLd";
import { SectionShell } from "@/components/Content";
import BlogDetailPage from "./blogDetailPage";
import { getPost, getPosts } from "@/lib/api";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { getSite } from "@/lib/site";
import { getServerLocale } from "@/lib/i18n-server";
import { createTranslator, getDictionary } from "@/lib/dictionary";
import { formatDate } from "@/lib/format";

export async function generateStaticParams() {
  const posts = await getPosts("en");
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const post = await getPost(slug, locale);
  if (!post) return { title: t("common.notFound"), robots: { index: false } };
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
    locale,
  });
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const site = getSite(locale);
  const posts = await getPosts(locale);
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
          publisher: { "@type": "Organization", name: site.name },
        }}
      />

      <PageHero
        eyebrow={post.category}
        title={post.title}
        intro={post.excerpt}
        image={post.image}
        imageAlt={post.title}
        crumbs={[
          { name: t("pages.blog.crumb"), path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
        meta={[formatDate(post.date, locale), t("postCard.minRead", { mins: post.readMins })]}
      />

      <BlogDetailPage data={post} />

      <SectionShell
        tone="white"
        eyebrow={t("pages.blogDetail.keepReading")}
        title={t("pages.blogDetail.moreFromBlog")}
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
