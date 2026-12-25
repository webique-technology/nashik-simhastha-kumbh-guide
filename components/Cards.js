"use client";

import Link from "next/link";
import SmartImage from "./SmartImage";
import TiltCard from "./TiltCard";
import { ArrowRight } from "lucide-react";
import Icon from "./Icon";
import { useLanguage } from "./LanguageContext";
import { formatPrice } from "@/lib/format";

export function AttractionCard({ item }) {
  const { t } = useLanguage();
  return (
    <TiltCard className="tilt">
      <article className="card">
        <Link
          href={`/attractions/${item.slug}`}
          className="card__media"
          aria-label={item.name}
        >
          <SmartImage
            src={item.image}
            alt={t("cards.attractionAlt", { name: item.name })}
            fallback="/images/placeholders/temple.svg"
          />
        </Link>
        <div className="card__body">
          {item.distanceKm != null && (
            <span className="pill">
              {t("cards.kmFromNashik", { km: item.distanceKm })}
            </span>
          )}
          <h3 className="card__title">
            <Link href={`/attractions/${item.slug}`}>{item.name}</Link>
          </h3>
          <p>{item.summary}</p>
          <div className="card__actions">
            <Link href={`/attractions/${item.slug}`} className="link-strong">
              {t("cards.readMore")}
            </Link>
            <a
              className="btn btn--small btn--primary"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapsQuery || item.name)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("cards.getDirections")}
            </a>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export function GhatCard({ item }) {
  const { t } = useLanguage();
  return (
    <TiltCard className="tilt">
      <article className="card card--row">
        <Link
          href={`/ghats/${item.slug}`}
          className="card__media card__media--side"
          aria-label={item.name}
        >
          <SmartImage
            src={item.image}
            alt={t("cards.ghatAlt", { name: item.name })}
            ratio="1 / 1"
            sizes="160px"
          />
          <span className="pill card-badge-absolute">
            {t("cards.sacredGhat")}
          </span>
        </Link>
        <div className="card__body justify-between">
          <div>
            <h3 className="card__title">
              <Link href={`/ghats/${item.slug}`}>{item.name}</Link>
            </h3>
            <p className="line-clamp-3">{item.summary}</p>
          </div>
          <a
            className="btn btn--small btn--primary"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapsQuery || item.name)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("cards.getDirections")}
          </a>
        </div>
      </article>
    </TiltCard>
  );
}

export function ListingCard({ item, categoryName }) {
  const { locale, t } = useLanguage();
  return (
    <TiltCard className="tilt">
      <article className="card">
        <Link
          href={`/services/${item.category}/${item.slug}`}
          className="card__media"
          aria-label={item.name}
        >
          <SmartImage
            src={Array.isArray(item.image) ? item.image[0] : item.image}
            alt={t("cards.listingAlt", { name: item.name, area: item.area })}
            fallback="/images/placeholders/service.svg"
          />
        </Link>
        <div className="card__body">
          <div className="pill-row">
            <span className="pill">{item.area}</span>
            {item.isSample && (
              <span className="pill pill--muted">{t("cards.sample")}</span>
            )}
          </div>
          <h3 className="card__title">
            <Link href={`/services/${item.category}/${item.slug}`}>
              {item.name}
            </Link>
          </h3>
          <p>{item.summary}</p>
          <div className="card__actions">
            {item.priceFrom ? (
              <strong>
                {t("cards.fromPrice", {
                  price: formatPrice(item.priceFrom, locale),
                })}
              </strong>
            ) : (
              <span className="muted">{categoryName}</span>
            )}
            <Link
              href={`/services/${item.category}/${item.slug}`}
              className="btn btn--small btn--outline"
            >
              {t("cards.viewDetails")} <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export function StayCard({ item, ctaText, distance, href }) {
  const { t } = useLanguage();
  if (!item) return null;

  const primaryImage = Array.isArray(item.image) ? item.image[0] : item.image;
  const locationText = [item.area, distance || item.distance]
    .filter(Boolean)
    .join(" · ");
  const cardHref = href || `/services/${item.category}/${item.slug}`;

  return (
    <Link href={cardHref} className="stay-card">
      <div className="sc-media">
        <SmartImage
          src={primaryImage}
          alt={item.name}
          fallback="/images/placeholders/service.svg"
          ratio="4 / 3"
          sizes="(max-width: 768px) 100vw, 33vw"
          className="sc-img"
        />
      </div>

      <div className="sc-body">
        <h3 className="sc-title">{item.name}</h3>
        {locationText && <p className="sc-meta">{locationText}</p>}

        <span className="sc-cta">
          {ctaText || t("cards.viewStay")}
          <ArrowRight size={15} strokeWidth={2.2} className="sc-arrow" />
        </span>
      </div>
    </Link>
  );
}
