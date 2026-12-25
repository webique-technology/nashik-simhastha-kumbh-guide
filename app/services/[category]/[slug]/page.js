import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import Icon from "@/components/Icon";
import {
  getCategory,
  getListing,
  getListings,
  getAllListingsForParams,
} from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { localBusinessSchema } from "@/lib/schema";
import { getSite } from "@/lib/site";
import ListingGallery from "@/components/ui/ListingGallery";
import { IconCheckList } from "@/components/ui/Common";
import { StayCard } from "@/components/Cards";
import { getServerLocale } from "@/lib/i18n-server";
import { createTranslator, getDictionary } from "@/lib/dictionary";
import { formatPrice } from "@/lib/format";

export const revalidate = 600;

export async function generateStaticParams() {
  const all = await getAllListingsForParams("en");
  return all.map((l) => ({ category: l.category, slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const [cat, item] = await Promise.all([
    getCategory(category, locale),
    getListing(category, slug, locale),
  ]);
  if (!item || !cat) return { title: t("common.notFound"), robots: { index: false } };

  const primaryImage = Array.isArray(item.image) ? item.image[0] : item.image;

  return buildMetadata({
    title: t("pages.listingDetail.metaTitle", {
      name: item.name,
      category: cat.name,
      area: item.area,
    }),
    description: item.summary,
    path: `/services/${cat.slug}/${item.slug}`,
    image: primaryImage && primaryImage.endsWith(".svg") ? undefined : primaryImage,
    noindex: !!item.isSample,
    locale,
  });
}

export default async function ListingPage({ params }) {
  const { category, slug } = await params;
  const locale = getServerLocale();
  const t = createTranslator(getDictionary(locale));
  const site = getSite(locale);

  const [cat, item] = await Promise.all([
    getCategory(category, locale),
    getListing(category, slug, locale),
  ]);
  if (!item || !cat) notFound();

  const related = (await getListings(cat.slug, locale))
    .filter((l) => l.slug !== item.slug)
    .slice(0, 2);
  const digits = (item.phone || "").replace(/[^0-9+]/g, "");
  const hasPhone = digits.length >= 8;

  const schema = localBusinessSchema(item, cat, locale);

  return (
    <>
      {!item.isSample && <JsonLd data={schema} />}
      <PageHero
        eyebrow={cat.name}
        title={item.name}
        intro={item.summary}
        crumbs={[
          { name: t("pages.services.crumb"), path: "/services" },
          { name: cat.name, path: `/services/${cat.slug}` },
          { name: item.name, path: `/services/${cat.slug}/${item.slug}` },
        ]}
      />
      <section className="section section--cream">
        <div className="container layout-aside">
          <article>
            <ListingGallery
              image={item.image}
              altPrefix={`${item.name}, ${cat.name} - ${item.area}`}
            />
            <h2 className="h3 mt">{t("pages.listingDetail.about")}</h2>
            {Array.isArray(item.description)
              ? item.description.map((d, index) => <p key={index}>{d}</p>)
              : item.description && <p>{item.description}</p>}
            {item.descriptionList?.length > 0 && (
              <ul className="description-list">
                {item.descriptionList.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}

            <div className="page-divider"></div>

            {item.amenities?.length > 0 && (
              <>
                <h2 className="h3 mt">{t("pages.listingDetail.highlights")}</h2>
                <IconCheckList list={item.amenities} keys={item.amenityKeys} />
              </>
            )}

            <div className="page-divider"></div>

            <h2 className="h3 mt">{t("pages.listingDetail.contact")}</h2>
            <dl className="info-detail-page">
              <div className="idp-itme">
                <h5>{t("pages.listingDetail.area")}</h5>
                <p>{item.area}</p>
              </div>
              <div className="page-divider"></div>
              <div className="idp-itme">
                <h5>{t("pages.listingDetail.address")}</h5>
                <p>{item.address}</p>
              </div>

              {item.priceFrom && (
                <>
                  <div className="page-divider"></div>
                  <div className="idp-itme">
                    <h5>{t("pages.listingDetail.price")}</h5>
                    <p>{t("cards.fromPrice", { price: formatPrice(item.priceFrom, locale) })}</p>
                  </div>
                </>
              )}
            </dl>
            <div className="btn-row">
              {hasPhone && (
                <a className="btn btn--primary" href={`tel:${digits}`}>
                  <Icon name="phone" size={18} /> {t("serviceListing.callNow")}
                </a>
              )}
              <a
                className="btn btn--outline"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.name} ${item.area}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("cards.getDirections")}
              </a>
            </div>

            <div className="page-divider"></div>

            {related.length > 0 && (
              <>
                <h2 className="h3 mt">
                  {t("pages.listingDetail.moreOptions", { category: cat.name })}
                </h2>
                <div className="svc-grid svc-grid--2">
                  {related.map((l) => (
                    <StayCard
                      key={l.slug}
                      item={l}
                      ctaText={t("pages.listingDetail.viewCategory", {
                        category: cat.name.toUpperCase(),
                      })}
                    />
                  ))}
                </div>
              </>
            )}
            <p className="muted-p mt">
              <Link href={`/services/${cat.slug}`}>
                {t("pages.listingDetail.backToAll", { category: cat.name })}
              </Link>
            </p>
          </article>

          <aside
            className="aside-card"
            id="enquiry"
            aria-label={t("pages.listingDetail.enquiryAria")}
          >
            <h2 className="h3">{t("pages.listingDetail.enquiryTitle")}</h2>
            <p>
              {t("pages.listingDetail.enquiryDesc", {
                siteName: site.shortName,
                name: item.name,
              })}
            </p>
            <LeadForm
              type={`listing-${cat.slug}`}
              subject={`Enquiry: ${item.name}`}
              fields={[
                { name: "name", label: t("forms.yourName"), required: true },
                { name: "phone", label: t("forms.phone"), type: "tel", required: true },
                { name: "date", label: t("forms.visitDate"), type: "date" },
                { name: "message", label: t("forms.message"), type: "textarea" },
              ]}
            />
          </aside>
        </div>
      </section>
    </>
  );
}
