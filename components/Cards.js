import Link from "next/link";
import SmartImage from "./SmartImage";
import TiltCard from "./TiltCard";
import { ArrowRight } from "lucide-react";
import Icon from "./Icon";

export function AttractionCard({ item }) {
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
            alt={`${item.name}, Nashik`}
            fallback="/images/placeholders/temple.svg"
          />
        </Link>
        <div className="card__body">
          {item.distanceKm != null && (
            <span className="pill">{item.distanceKm} km from Nashik</span>
          )}
          <h3 className="card__title">
            <Link href={`/attractions/${item.slug}`}>{item.name}</Link>
          </h3>
          <p>{item.summary}</p>
          <div className="card__actions">
            <Link href={`/attractions/${item.slug}`} className="link-strong">
              Read more
            </Link>
            <a
              className="btn btn--small btn--primary"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapsQuery || item.name)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions
            </a>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export function GhatCard({ item }) {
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
            alt={`${item.name} on the Godavari, Nashik`}
            ratio="1 / 1"
            sizes="160px"
          />
          <span className="pill card-badge-absolute">Sacred Ghat</span>
        </Link>
        <div className="card__body">
          <h3 className="card__title">
            <Link href={`/ghats/${item.slug}`}>{item.name}</Link>
          </h3>
          <p className="line-clamp-3">{item.summary}</p>
          <a
            className="btn btn--small btn--primary"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapsQuery || item.name)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions
          </a>
        </div>
      </article>
    </TiltCard>
  );
}

export function ListingCard({ item, categoryName }) {
  return (
    <TiltCard className="tilt">
      <article className="card">
        <Link
          href={`/services/${item.category}/${item.slug}`}
          className="card__media"
          aria-label={item.name}
        >
          <SmartImage
            src={item.image}
            alt={`${item.name} in ${item.area}`}
            fallback="/images/placeholders/service.svg"
          />
        </Link>
        <div className="card__body">
          <div className="pill-row">
            <span className="pill">{item.area}</span>
            {item.isSample && <span className="pill pill--muted">Sample</span>}
          </div>
          <h3 className="card__title">
            <Link href={`/services/${item.category}/${item.slug}`}>
              {item.name}
            </Link>
          </h3>
          <p>{item.summary}</p>
          <div className="card__actions">
            {item.priceFrom ? (
              <strong>From ₹{item.priceFrom}</strong>
            ) : (
              <span className="muted">{categoryName}</span>
            )}
            <Link
              href={`/services/${item.category}/${item.slug}`}
              className="btn btn--small btn--outline"
            >
              View details <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export function StayCard({ item, ctaText = "VIEW STAY", distance, href }) {
  if (!item) return null;

  // Handle both string and array image formats safely
  const primaryImage = Array.isArray(item.image) ? item.image[0] : item.image;

  // Build subtitle (e.g., "Ramkund · 0.6 km" or just "Nashik")
  const locationText = [item.area, distance || item.distance]
    .filter(Boolean)
    .join(" · ");

  // Default route to your dynamic listing page unless overridden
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
          {ctaText}
          <ArrowRight size={15} strokeWidth={2.2} className="sc-arrow" />
        </span>
      </div>
    </Link>
  );
}
