import { absoluteUrl } from "@/lib/seo";
import posts from "@/data/blog.json";
import {
  getAttractions,
  getCategories,
  getGhats,
  getListings,
} from "@/lib/api";

export default async function sitemap() {
  const [categories, listings, attractions, ghats] = await Promise.all([
    getCategories(),
    getListings(),
    getAttractions(),
    getGhats(),
  ]);
  const now = new Date();

  const staticPages = [
    "/",
    "/about-kumbh",
    "/what-is-kumbh-mela",
    "/history",
    "/kumbh-mela-dates",
    "/amrit-snan",
    "/akhadas",
    "/where-to-stay",
    "/attractions",
    "/local-services",
    "/entertainment",
    "/quick-guide",
    "/how-to-reach",
    "/ghats",
    "/kumbh-parking",
    "/emergency",
    "/services",
    "/blog",
    "/faq",
    "/about-us",
    "/request-qr-band",
    "/contact",
    "/privacy",
    "/terms",
    "/credits",
    ...posts.map((p) => `/blog/${p.slug}`),
  ].map((path) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.8,
  }));

  return [
    ...staticPages,
    ...categories.map((c) => ({
      url: absoluteUrl(`/services/${c.slug}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    })),
    ...listings
      .filter((l) => !l.isSample)
      .map((l) => ({
        url: absoluteUrl(`/services/${l.category}/${l.slug}`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.6,
      })),
    ...attractions.map((a) => ({
      url: absoluteUrl(`/attractions/${a.slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    ...ghats.map((g) => ({
      url: absoluteUrl(`/ghats/${g.slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}
