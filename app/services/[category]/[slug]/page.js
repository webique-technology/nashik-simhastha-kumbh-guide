import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import SmartImage from "@/components/SmartImage";
import LeadForm from "@/components/LeadForm";
import Icon from "@/components/Icon";
import { ServiceCard, groupCopy } from "@/components/ServiceListing";
import {
  getCategory,
  getListing,
  getListings,
  getAllListingsForParams,
} from "@/lib/api";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { SITE } from "@/lib/site";
import ListingGallery from "@/components/ui/ListingGallery";
import { IconCheckList, IconCheckLIst } from "@/components/ui/Common";
import { StayCard } from "@/components/Cards";

export const revalidate = 600;

export async function generateStaticParams() {
  const all = await getAllListingsForParams();
  return all.map((l) => ({ category: l.category, slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const [cat, item] = await Promise.all([
    getCategory(params.category),
    getListing(params.category, params.slug),
  ]);
  if (!item || !cat) return { title: "Not found", robots: { index: false } };

  const primaryImage = Array.isArray(item.image) ? item.image[0] : item.image;

  return buildMetadata({
    title: `${item.name}, ${cat.name} in ${item.area}`,
    description: item.summary,
    path: `/services/${cat.slug}/${item.slug}`,
    image:
      primaryImage && primaryImage.endsWith(".svg") ? undefined : primaryImage,
    noindex: !!item.isSample, // sample listings never go to Google
  });
}

export default async function ListingPage({ params }) {
  const [cat, item] = await Promise.all([
    getCategory(params.category),
    getListing(params.category, params.slug),
  ]);
  if (!item || !cat) notFound();

  const primaryImage = Array.isArray(item.image) ? item.image[0] : item.image;

  const related = (await getListings(cat.slug))
    .filter((l) => l.slug !== item.slug)
    .slice(0, 2);
  const digits = (item.phone || "").replace(/[^0-9+]/g, "");
  const hasPhone = digits.length >= 8;
  const wa = (item.whatsapp || "").replace(/[^0-9]/g, "");

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: item.name,
    description: item.description,
    image: primaryImage ? absoluteUrl(primaryImage) : undefined,
    url: absoluteUrl(`/services/${cat.slug}/${item.slug}`),
    telephone: hasPhone ? digits : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: item.area,
      addressRegion: "Maharashtra",
      addressCountry: "IN",
      streetAddress: item.address,
    },
    priceRange: item.priceFrom ? `From INR ${item.priceFrom}` : undefined,
  };

  return (
    <>
      {!item.isSample && <JsonLd data={schema} />}
      <PageHero
        eyebrow={cat.name}
        title={item.name}
        intro={item.summary}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: cat.name, path: `/services/${cat.slug}` },
          { name: item.name, path: `/services/${cat.slug}/${item.slug}` },
        ]}
      />
      <section className="section section--cream">
        <div className="container layout-aside">
          <article>
            {/* {Array.isArray(item.image) ? (
              <div className="detail-page-image-grid">
                {item.image.slice(0, 3).map((imgSrc, index) => (
                  <div key={index} className="detail-page-image-grid__item">
                    <SmartImage
                      src={imgSrc}
                      alt={`${item.name}, ${cat.name} in ${item.area} - ${index + 1}`}
                      fallback="/images/placeholders/service.svg"
                      priority={index === 0}
                      sizes={
                        index === 0
                          ? "(max-width: 768px) 100vw, 45vw"
                          : "(max-width: 768px) 100vw, 22vw"
                      }
                      className="smart-image--grid"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="detail-page-image-single">
                <SmartImage
                  src={item.image}
                  alt={`${item.name}, ${cat.name} in ${item.area}`}
                  fallback="/images/placeholders/service.svg"
                  ratio="16 / 9"
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="smart-image--hero"
                />
              </div>
            )} */}
            <ListingGallery
              image={item.image}
              altPrefix={`${item.name}, ${cat.name} in ${item.area}`}
            />
            <h2 className="h3 mt">About</h2>
            {/* <p>{item.description}</p> */}
            {Array.isArray(item.description)
              ? item.description.map((d, index) => (
                  <p key={index}>
                    {/* <Icon name="check" size={18} /> */}
                    {d}
                  </p>
                ))
              : item.description && <p>{item.description}</p>}
            {item.descriptionList?.length > 0 && (
              <>
                <ul className="description-list">
                  {item.descriptionList.map((d) => (
                    <li key={d}>
                      {/* <Icon name="check" size={18} /> */}
                      {d}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="page-divider"></div>

            {item.amenities?.length > 0 && (
              <>
                <h2 className="h3 mt">Highlights</h2>
                <IconCheckList list={item.amenities} />
              </>
            )}

            <div className="page-divider"></div>

            <h2 className="h3 mt">Contact</h2>
            <dl className="info-detail-page">
              <div className="idp-itme">
                <h5>Area</h5>
                <p>{item.area}</p>
              </div>
              <div className="page-divider"></div>
              <div className="idp-itme">
                <h5>Address</h5>
                <p>{item.address}</p>
              </div>

              {item.priceFrom && (
                <>
                  <div className="page-divider"></div>
                  <div className="idp-itme">
                    <h5>Price</h5>
                    <p>From ₹{item.priceFrom}</p>
                  </div>
                </>
              )}
            </dl>
            <div className="btn-row">
              {hasPhone && (
                <a className="btn btn--primary" href={`tel:${digits}`}>
                  <Icon name="phone" size={18} /> Call now
                </a>
              )}
              {/* {wa && (
                <a
                  className="btn btn--outline"
                  href={`https://wa.me/${wa}`}
                  rel="noopener"
                >
                  WhatsApp
                </a>
              )} */}
              <a
                className="btn btn--outline"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.name} ${item.area}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </a>
            </div>

            <div className="page-divider"></div>

            {related.length > 0 && (
              <>
                <h2 className="h3 mt">More {cat.name.toLowerCase()} options</h2>
                <div className="svc-grid svc-grid--2">
                  {related.map((l) => (
                    <StayCard
                      key={l.slug}
                      item={l}
                      ctaText={`VIEW ${cat.name.toUpperCase()}`}
                    />
                  ))}
                </div>
              </>
            )}
            <p className="muted-p mt">
              <Link href={`/services/${cat.slug}`}>
                ← Back to all {cat.name.toLowerCase()} listings
              </Link>
            </p>
          </article>

          <aside
            className="aside-card"
            id="enquiry"
            aria-label="Send an enquiry"
          >
            <h2 className="h3">Send an enquiry</h2>
            <p>
              Ask {SITE.shortName} about {item.name}. We usually reply the same
              day.
            </p>
            <LeadForm
              type={`listing-${cat.slug}`}
              subject={`Enquiry: ${item.name}`}
              fields={[
                { name: "name", label: "Your name", required: true },
                {
                  name: "phone",
                  label: "Phone number",
                  type: "tel",
                  required: true,
                },
                { name: "date", label: "Visit date", type: "date" },
                { name: "message", label: "Message", type: "textarea" },
              ]}
            />
          </aside>
        </div>
      </section>
    </>
  );
}
