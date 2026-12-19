/**
 * Data layer.
 *
 * If NEXT_PUBLIC_API_URL is set, every function reads from your backend/CMS
 * (JSON arrays, cached and revalidated every 10 minutes).
 * If it is empty or the request fails, it falls back to /data/*.json so the
 * site always works. Replace the JSON files or connect your CMS at any time
 * without touching any page code.
 */
import categoriesData from '@/data/categories.json';
import listingsData from '@/data/listings.json';
import attractionsData from '@/data/attractions.json';
import ghatsData from '@/data/ghats.json';
import snanData from '@/data/snan.json';
import faqsData from '@/data/faqs.json';
import sponsorsData from '@/data/sponsors.json';

const API = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/$/, '');
const REVALIDATE = 600;

async function remote(path) {
  if (!API) return null;
  try {
    const res = await fetch(`${API}${path}`, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return null;
    const json = await res.json();
    return Array.isArray(json) ? json : null;
  } catch {
    return null;
  }
}

export async function getGroups() {
  return (await remote('/groups')) ?? categoriesData.groups;
}

export async function getCategories() {
  return (await remote('/categories')) ?? categoriesData.categories;
}

export async function getCategory(slug) {
  const all = await getCategories();
  return all.find((c) => c.slug === slug) || null;
}

export async function getGroupsWithCategories() {
  const [groups, categories] = await Promise.all([getGroups(), getCategories()]);
  return groups.map((g) => ({ ...g, categories: categories.filter((c) => c.group === g.id) }));
}

export async function getListings(categorySlug) {
  const query = categorySlug ? `/listings?category=${encodeURIComponent(categorySlug)}` : '/listings';
  const all = (await remote(query)) ?? listingsData;
  return categorySlug ? all.filter((l) => l.category === categorySlug) : all;
}

export async function getListing(categorySlug, slug) {
  const list = await getListings(categorySlug);
  return list.find((l) => l.slug === slug) || null;
}

export async function getAttractions() {
  return (await remote('/attractions')) ?? attractionsData;
}

export async function getAttraction(slug) {
  const all = await getAttractions();
  return all.find((a) => a.slug === slug) || null;
}

export async function getGhats() {
  return (await remote('/ghats')) ?? ghatsData;
}

export async function getGhat(slug) {
  const all = await getGhats();
  return all.find((g) => g.slug === slug) || null;
}

export async function getSnanDates() {
  return (await remote('/snan-dates')) ?? snanData;
}

export async function getFaqs() {
  return (await remote('/faqs')) ?? faqsData;
}

export async function getSponsors() {
  return (await remote('/sponsors')) ?? sponsorsData;
}

export async function searchAll(q) {
  const term = (q || '').trim().toLowerCase();
  if (term.length < 2) return { listings: [], attractions: [], ghats: [] };
  const match = (item) =>
    [item.name, item.summary, item.description, item.area, ...(item.tags || [])]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(term);
  const [listings, attractions, ghats] = await Promise.all([getListings(), getAttractions(), getGhats()]);
  return {
    listings: listings.filter(match),
    attractions: attractions.filter(match),
    ghats: ghats.filter(match),
  };
}

export async function getAllListingsForParams() {
  return getListings();
}
