/**
 * Data layer with multilingual support (en, hi, mr).
 *
 * If NEXT_PUBLIC_API_URL is set, every function reads from your backend/CMS
 * (JSON arrays, cached and revalidated every 10 minutes).
 * If it is empty or the request fails, it falls back to /data/<locale>/*.json
 * and then /data/en/*.json so the site always works.
 */
import enCategories from '@/data/en/categories.json';
import hiCategories from '@/data/hi/categories.json';
import mrCategories from '@/data/mr/categories.json';

import enListings from '@/data/en/listings.json';
import hiListings from '@/data/hi/listings.json';
import mrListings from '@/data/mr/listings.json';

import enAttractions from '@/data/en/attractions.json';
import hiAttractions from '@/data/hi/attractions.json';
import mrAttractions from '@/data/mr/attractions.json';

import enGhats from '@/data/en/ghats.json';
import hiGhats from '@/data/hi/ghats.json';
import mrGhats from '@/data/mr/ghats.json';

import enSnan from '@/data/en/snan.json';
import hiSnan from '@/data/hi/snan.json';
import mrSnan from '@/data/mr/snan.json';

import enFaqs from '@/data/en/faqs.json';
import hiFaqs from '@/data/hi/faqs.json';
import mrFaqs from '@/data/mr/faqs.json';

import enSponsors from '@/data/en/sponsors.json';
import hiSponsors from '@/data/hi/sponsors.json';
import mrSponsors from '@/data/mr/sponsors.json';

import enBlog from '@/data/en/blog.json';
import hiBlog from '@/data/hi/blog.json';
import mrBlog from '@/data/mr/blog.json';

import { DEFAULT_LOCALE, isValidLocale } from './i18n';

const LOCAL_DATA = {
  en: {
    categories: enCategories,
    listings: enListings,
    attractions: enAttractions,
    ghats: enGhats,
    snan: enSnan,
    faqs: enFaqs,
    sponsors: enSponsors,
    blog: enBlog,
  },
  hi: {
    categories: hiCategories,
    listings: hiListings,
    attractions: hiAttractions,
    ghats: hiGhats,
    snan: hiSnan,
    faqs: hiFaqs,
    sponsors: hiSponsors,
    blog: hiBlog,
  },
  mr: {
    categories: mrCategories,
    listings: mrListings,
    attractions: mrAttractions,
    ghats: mrGhats,
    snan: mrSnan,
    faqs: mrFaqs,
    sponsors: mrSponsors,
    blog: mrBlog,
  },
};

function resolveLocale(locale) {
  return isValidLocale(locale) ? locale : DEFAULT_LOCALE;
}

function localDataset(key, locale) {
  const safe = resolveLocale(locale);
  return LOCAL_DATA[safe]?.[key] ?? LOCAL_DATA[DEFAULT_LOCALE][key];
}

const API = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/$/, '');
const REVALIDATE = 600;

async function remote(path, locale) {
  if (!API) return null;
  const safe = resolveLocale(locale);
  const sep = path.includes('?') ? '&' : '?';
  try {
    const res = await fetch(`${API}${path}${sep}lang=${encodeURIComponent(safe)}`, {
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return Array.isArray(json) ? json : null;
  } catch {
    return null;
  }
}

export async function getGroups(locale = DEFAULT_LOCALE) {
  return (await remote('/groups', locale)) ?? localDataset('categories', locale).groups;
}

export async function getCategories(locale = DEFAULT_LOCALE) {
  return (await remote('/categories', locale)) ?? localDataset('categories', locale).categories;
}

export async function getCategory(slug, locale = DEFAULT_LOCALE) {
  const all = await getCategories(locale);
  return all.find((c) => c.slug === slug) || null;
}

export async function getGroupsWithCategories(locale = DEFAULT_LOCALE) {
  const [groups, categories] = await Promise.all([getGroups(locale), getCategories(locale)]);
  return groups.map((g) => ({ ...g, categories: categories.filter((c) => c.group === g.id) }));
}

export async function getListings(categorySlug, locale = DEFAULT_LOCALE) {
  const query = categorySlug ? `/listings?category=${encodeURIComponent(categorySlug)}` : '/listings';
  const all = (await remote(query, locale)) ?? localDataset('listings', locale);
  return categorySlug ? all.filter((l) => l.category === categorySlug) : all;
}

export async function getListing(categorySlug, slug, locale = DEFAULT_LOCALE) {
  const list = await getListings(categorySlug, locale);
  return list.find((l) => l.slug === slug) || null;
}

export async function getAttractions(locale = DEFAULT_LOCALE) {
  return (await remote('/attractions', locale)) ?? localDataset('attractions', locale);
}

export async function getAttraction(slug, locale = DEFAULT_LOCALE) {
  const all = await getAttractions(locale);
  return all.find((a) => a.slug === slug) || null;
}

export async function getGhats(locale = DEFAULT_LOCALE) {
  return (await remote('/ghats', locale)) ?? localDataset('ghats', locale);
}

export async function getGhat(slug, locale = DEFAULT_LOCALE) {
  const all = await getGhats(locale);
  return all.find((g) => g.slug === slug) || null;
}

export async function getPosts(locale = DEFAULT_LOCALE) {
  return (await remote('/posts', locale)) ?? localDataset('blog', locale);
}

export async function getPost(slug, locale = DEFAULT_LOCALE) {
  const all = await getPosts(locale);
  return all.find((p) => p.slug === slug) || null;
}

export async function getSnanDates(locale = DEFAULT_LOCALE) {
  return (await remote('/snan-dates', locale)) ?? localDataset('snan', locale);
}

export async function getFaqs(locale = DEFAULT_LOCALE) {
  return (await remote('/faqs', locale)) ?? localDataset('faqs', locale);
}

export async function getSponsors(locale = DEFAULT_LOCALE) {
  return (await remote('/sponsors', locale)) ?? localDataset('sponsors', locale);
}

export async function searchAll(q, locale = DEFAULT_LOCALE) {
  const term = (q || '').trim().toLowerCase();
  if (term.length < 2) return { listings: [], attractions: [], ghats: [] };
  const match = (item) => {
    const desc = Array.isArray(item.description) ? item.description.join(' ') : item.description;
    return [item.name, item.summary, desc, item.area, ...(item.tags || [])]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(term);
  };
  const [listings, attractions, ghats] = await Promise.all([
    getListings(undefined, locale),
    getAttractions(locale),
    getGhats(locale),
  ]);
  return {
    listings: listings.filter(match),
    attractions: attractions.filter(match),
    ghats: ghats.filter(match),
  };
}

export async function getAllListingsForParams(locale = DEFAULT_LOCALE) {
  return getListings(undefined, locale);
}
