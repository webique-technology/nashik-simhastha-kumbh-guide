import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import {
  CtaBand,
  DataTable,
  LinkCards,
  SectionShell,
  TipList,
} from "@/components/Content";
import { getCategories } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 600;

export const metadata = buildMetadata({
  title:
    "Where to Stay for Nashik Kumbh Mela 2027: Hotels, Lodges, Tents & Areas",
  description:
    "Where to stay for the Nashik Kumbh Mela 2027: hotels, lodges, resorts and tent camps, the best areas (Panchavati, Nashik Road, Gangapur Road, Trimbakeshwar, Igatpuri) and booking tips.",
  path: "/where-to-stay",
});

const AREAS = [
  [
    "Panchavati / Ramkund",
    "Walk to the ghats; Kalaram Mandir, Sita Gufa",
    "Pilgrims who want to be at the centre",
    // "₹₹ – ₹₹₹",
  ],
  [
    "Nashik Road",
    "Near the railway station; good connections",
    "Train travellers, budget stays",
    // "₹ – ₹₹",
  ],
  [
    "College Rd / Gangapur Rd",
    "Modern hotels, cafés; 4–7 km to ghats",
    "Families wanting comfort",
    // "₹₹ – ₹₹₹₹",
  ],
  [
    "Mumbai Naka / Dwarka",
    "Highway access, big hotels",
    "Road trippers and groups",
    // "₹₹ – ₹₹₹",
  ],
  [
    "Trimbakeshwar",
    "Temple town; Kushavarta, Jyotirlinga",
    "Shaiva snan, pujas at Trimbak",
    // "₹ – ₹₹",
  ],
  [
    "Igatpuri / Ghoti",
    "Hill resorts 45–50 km away",
    "Quiet stays, day trips",
    // "₹₹ – ₹₹₹₹",
  ],
];

export default async function WhereToStayPage() {
  const cats = (await getCategories()).filter((c) => c.group === "stay");
  return (
    <>
      <PageHero
        eyebrow="Explore Nashik · Stay"
        title="Where to Stay for Nashik Kumbh Mela 2027"
        intro="From luxury hotels to humble dharamshalas and riverside tent cities: find a stay that fits your budget and is close to the ghats."
        image="/images/categories/hotel.jpg"
        imageAlt="Hotel room"
        crumbs={[
          { name: "Explore Nashik", path: "/attractions" },
          { name: "Where to Stay", path: "/where-to-stay" },
        ]}
        meta={[
          "Hotels",
          "Lodges & dharamshalas",
          "Resorts & villas",
          "Tent camps",
        ]}
      />

      <SectionShell
        tone="cream"
        eyebrow="Browse by type"
        title="Choose Your Stay"
      >
        <LinkCards
          cols={4}
          items={cats.map((c) => ({
            title: c.name,
            text: c.description,
            href: `/services/${c.slug}`,
            image: c.image,
            icon: c.icon,
            cta: "View listings",
          }))}
        />
      </SectionShell>

      <SectionShell
        tone="white"
        eyebrow="Area guide"
        title="Best Areas to Stay in Nashik"
        text="Closer to Ramkund means less walking on snan days but higher prices and earlier sell-outs."
      >
        <Reveal>
          <DataTable
            columns={["Area", "Why stay here", "Best for"]}
            rows={AREAS}
          />
        </Reveal>
      </SectionShell>

      <SectionShell
        tone="cream"
        eyebrow="Book smart"
        title="Booking Tips for the Kumbh"
        narrow
      >
        <TipList
          items={[
            "Book 3–6 months in advance; Amrit Snan weekends sell out first.",
            "Confirm the exact distance to Ramkund and whether vehicles can reach the property on snan days.",
            "Ask about minimum-night packages and cancellation rules during the Mela.",
            "Prefer verified listings and pay advance only through traceable methods (UPI/bank).",
            "Beware of fake booking pages and anyone asking for full payment by personal transfer.",
            "Families with elders: choose ground-floor rooms and stays near a hospital.",
          ]}
        />
      </SectionShell>

      <CtaBand
        eyebrow="Own a hotel, lodge or homestay?"
        title="List your property for Kumbh 2027"
        text="Reach pilgrims searching for stays near Ramkund and Trimbakeshwar."
        image="/images/categories/resort.jpg"
        actions={[
          {
            label: "List Your Business",
            href: "/contact?subject=Business%20Listing",
          },
          { label: "All Services", href: "/services" },
        ]}
      />
    </>
  );
}
