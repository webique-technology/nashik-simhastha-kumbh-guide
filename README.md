# Nashik Kumbh Mela Guide (Next.js, JavaScript)

A fast, SEO-ready, dynamic website for Nashik Kumbh Mela 2027 with a 3D hero,
animated sections, service directory pages and lead forms.

**Stack:** Next.js 14 (App Router) · React 18 · JavaScript · React Three Fiber (3D) · Framer Motion (animation) · plain CSS

---

## 1. Run it

```bash
npm install
cp .env.example .env.local      # then edit the values
npm run dev                     # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

Requires Node.js 18.17 or newer.

---

## 2. What you get

| URL                                                    | What it is                                                                                   |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `/`                                                    | Home: 3D hero, service groups, Amrit Snan countdown, about, attractions, ghats, QR band, FAQ |
| `/services`                                            | All services in 4 colour groups                                                              |
| `/services/[category]`                                 | Listing page per category (hotel, pandit-in-nashik, car-rental ...)                          |
| `/services/[category]/[slug]`                          | Single listing page with enquiry form                                                        |
| `/attractions`, `/attractions/[slug]`                  | Attractions                                                                                  |
| `/ghats`, `/ghats/[slug]`                              | Pooja ghats                                                                                  |
| `/amrit-snan`                                          | Dates, live countdown, tips                                                                  |
| `/about-kumbh`                                         | What / history + FAQ                                                                         |
| `/request-qr-band`                                     | Free QR band request form                                                                    |
| `/contact`                                             | Contact and "list your business" form                                                        |
| `/search?q=`                                           | Site search (not indexed by Google)                                                          |
| `/api/lead`                                            | Receives every form submission                                                               |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Generated automatically                                                                      |

---

## 3. Make it dynamic (your backend)

All content is read through **`lib/api.js`**.

- If `NEXT_PUBLIC_API_URL` is **empty**, the site uses the JSON files in `/data` (works out of the box).
- If it is **set**, the site reads from your backend and falls back to `/data` if the backend is down.
- Pages are cached and refreshed every 10 minutes (`revalidate = 600`), so a new listing added in your admin panel appears on the site automatically. No rebuild needed.

Your backend (Strapi, Sanity, Node, Laravel ...) only has to return **plain JSON arrays** at these URLs:

| Endpoint                       | Returns          | Same shape as                         |
| ------------------------------ | ---------------- | ------------------------------------- |
| `GET /groups`                  | service groups   | `data/categories.json` → `groups`     |
| `GET /categories`              | categories       | `data/categories.json` → `categories` |
| `GET /listings?category=hotel` | listings         | `data/listings.json`                  |
| `GET /attractions`             | attractions      | `data/attractions.json`               |
| `GET /ghats`                   | ghats            | `data/ghats.json`                     |
| `GET /snan-dates`              | Amrit Snan dates | `data/snan.json`                      |
| `GET /faqs`                    | FAQs             | `data/faqs.json`                      |
| `GET /sponsors`                | sponsors         | `data/sponsors.json`                  |

**Add a real hotel** (JSON example, or create the same fields in your CMS):

```json
{
  "id": "hotel-ganga-view",
  "slug": "hotel-ganga-view",
  "category": "hotel",
  "name": "Hotel Ganga View",
  "area": "Nashik",
  "summary": "Rooms 5 minutes from Ramkund.",
  "description": "Longer description...",
  "address": "Panchavati, Nashik",
  "phone": "+919999999999",
  "whatsapp": "919999999999",
  "priceFrom": 1800,
  "tags": ["hotel", "family"],
  "amenities": ["AC rooms", "Parking", "Veg restaurant"],
  "image": "/images/listings/hotel-ganga-view.jpg",
  "isSample": false
}
```

Listings with `"isSample": true` are marked `noindex` and left out of the sitemap, so set it to `false` for real businesses.

**Add a new service category:** add it to `categories` (with a `group` id) and it gets its own page, sitemap entry, footer link and home-page card automatically.

---

## 4. Images

- Put photos in `public/images/...` and point to them from the data (`"image": "/images/ghats/ramkund.jpg"`).
- `next/image` resizes them and serves AVIF/WebP automatically.
- For CMS/CDN images set `NEXT_PUBLIC_IMAGE_HOST=cdn.yourdomain.com` in `.env.local`.
- If a photo is missing, `SmartImage` shows a styled placeholder instead of a broken image.
- Every image gets an `alt` text built from the item name (good for SEO and accessibility).

---

## 5. The 3D scene

- `components/three/Kalash.js`: the golden kalash, built from code (no model file needed).
- `components/three/Hero3D.js`: hero scene with kalash, rotating rings, floating diyas, ripples and embers. Reacts to mouse and scroll.
- `components/three/KalashViewer.js`: smaller 3D kalash in the About section.

Performance is built in: 3D loads only in the browser, pauses when off-screen, uses fewer particles on phones, is skipped when WebGL is missing, and respects "reduce motion". To use your own 3D model later, add `@react-three/drei` and load a `.glb` with `useGLTF`.

---

## 6. SEO checklist (already done in code)

- Unique `<title>`, description, canonical URL, Open Graph and Twitter tags on every page (`lib/seo.js`).
- Structured data (JSON-LD): Organization, WebSite + SearchAction, Event (Kumbh), FAQPage, BreadcrumbList, ItemList, LocalBusiness, TouristAttraction, Place.
- One `<h1>` per page, semantic headings, skip link, accessible forms.
- `sitemap.xml`, `robots.txt`, web manifest, auto-generated OG image.
- Server-rendered HTML, so Google reads all content.
- Footer links every service, attraction and ghat for fast crawling.

**You still need to:**

1. Set `NEXT_PUBLIC_SITE_URL` to your real domain before deploying.
2. Add the site to Google Search Console and submit `/sitemap.xml` (token goes in `NEXT_PUBLIC_GOOGLE_VERIFICATION`).
3. Replace placeholder photos and sample listings with real ones.
4. Confirm the Amrit Snan dates with the official source (`data/snan.json`).
5. Create a Google Business Profile for your business.

---

## 7. Forms (enquiry, QR band, contact)

All forms post to `/api/lead`. Set `LEAD_WEBHOOK_URL` to forward each lead to a Google Sheet (Apps Script / Zapier / Make), a CRM or an email service. Without it, leads are printed in the server log. The forms include a honeypot against spam bots. For heavy traffic add rate limiting (for example Upstash Ratelimit or your host's firewall).

---

## 8. Deploy

**Vercel (easiest):** push to GitHub, import the repo in Vercel, add the environment variables from `.env.example`, then Deploy.

**Your own server:** `npm run build && npm start` behind Nginx, or use Docker / PM2.

---

## 9. Folder map

```
app/                 pages, layout, sitemap, robots, API
  services/          category + listing pages (dynamic)
  attractions/ ghats/ amrit-snan/ about-kumbh/ request-qr-band/ contact/ search/
  api/lead/          form endpoint
components/          Header, Footer, cards, forms, home sections
  three/             3D scene
lib/                 api.js (data layer), seo.js, schema.js, site.js
data/                JSON content (replace with CMS)
public/images/       your photos
```

Edit your site name, nav and contact defaults in `lib/site.js`. Colours are CSS variables at the top of `app/globals.css`.

---

**Disclaimer:** this project ships with sample listings and placeholder images. It is an independent information site and must not claim to be the official Kumbh Mela website.

# nashik-simhastha-kumbh-guide
