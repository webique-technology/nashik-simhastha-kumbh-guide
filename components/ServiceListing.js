import Link from "next/link";
import SmartImage from "./SmartImage";
import Icon from "./Icon";

/* ------------------------------------------------------------------
   Building blocks for the service category ("inner") pages:
   PartnerBanner, CategoryChips, ServiceCard.
   ------------------------------------------------------------------ */

const GROUP_COPY = {
  stay: {
    noun: "Hotel",
    label: "Accommodation",
    all: "All Stays",
    allHref: "/where-to-stay",
    unit: "night",
  },
  food: {
    noun: "Restaurant",
    label: "Food & Entertainment",
    all: "All Food & Fun",
    allHref: "/services",
  },
  spiritual: {
    noun: "Service",
    label: "Spiritual Services",
    all: "All Spiritual",
    allHref: "/services",
  },
  travel: {
    noun: "Business",
    label: "Travel & Help",
    all: "All Travel & Help",
    allHref: "/services",
  },
};

export function groupCopy(groupId) {
  return (
    GROUP_COPY[groupId] || {
      noun: "Business",
      label: "Services",
      all: "All Services",
      allHref: "/services",
    }
  );
}

/** Promo strip at the top of every category page, inviting businesses to list. */
export function PartnerBanner({ group, image }) {
  const { noun } = groupCopy(group);
  const perks = [
    {
      icon: "users",
      title: "High Visibility",
      text: "Among thousands of pilgrims",
    },
    {
      icon: "shield",
      title: "Trusted Partner",
      text: "Verified partner badge",
    },
    {
      icon: "star",
      title: "More Bookings",
      text: "Reach high-intent travellers",
    },
    { icon: "flag", title: "Premium Exposure", text: "Showcase your brand" },
  ];
  return (
    <section
      className="partner-banner"
      aria-label={`Become a ${noun.toLowerCase()} partner`}
    >
      <div className="partner-banner__bg" aria-hidden="true">
        <SmartImage
          src={image}
          alt=""
          ratio="auto"
          sizes="100vw"
          fallback="/images/home/hero-ghat.jpg"
        />
      </div>
      <div className="container partner-banner__inner">
        <div className="partner-banner__badge" aria-hidden="true">
          <Icon name="hotel" size={22} />
          <span>{noun} Partner</span>
        </div>
        <div className="partner-banner__copy">
          <p className="partner-banner__kicker">
            Brand your {noun.toLowerCase()}
          </p>
          <h2 className="partner-banner__title">At Kumbh 2027</h2>
          <ul className="partner-banner__perks">
            {perks.map((p) => (
              <li key={p.title}>
                <span className="partner-banner__icon">
                  <Icon name={p.icon} size={20} />
                </span>
                <strong>{p.title}</strong>
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="partner-banner__cta">
          <div className="partner-banner__logo" aria-hidden="true">
            <span>Your</span>
            <strong>{noun} Logo</strong>
            <span>Here</span>
          </div>
          <Link
            href={`/contact?subject=${encodeURIComponent(`${noun} Partner Listing`)}`}
            className="partner-banner__btn"
          >
            Become a {noun} Partner <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Pill filters: "All" + every category in the same group. */
export function CategoryChips({ group, categories, active }) {
  const copy = groupCopy(group);
  return (
    <nav className="chip-bar" aria-label="Filter by type">
      <div className="container chip-bar__inner">
        <Link href={copy.allHref} className="chip">
          {copy.all}
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/services/${c.slug}`}
            className={`chip ${c.slug === active ? "chip--active" : ""}`}
            aria-current={c.slug === active ? "page" : undefined}
          >
            <Icon name={c.icon} size={15} /> {c.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}

const MAX_TAGS = 4;

/** Compact listing card: photo, badges, amenities, price, Call + WhatsApp. */
export function ServiceCard({ item, category, unit }) {
  const href = `/services/${item.category}/${item.slug}`;
  const digits = (item.phone || "").replace(/[^0-9+]/g, "");
  const hasPhone = digits.length >= 8;
  let wa = (item.whatsapp || "").replace(/[^0-9]/g, "");
  if (!wa && hasPhone) wa = digits.replace(/[^0-9]/g, "");
  if (wa.length === 10) wa = `91${wa}`; // Indian mobile without country code

  const tags = item.amenities || [];
  const shown = tags.slice(0, MAX_TAGS);
  const extra = tags.length - shown.length;

  return (
    <article
      className={`svc-card ${item.featured ? "svc-card--featured" : ""}`}
    >
      <Link href={href} className="svc-card__media" aria-label={item.name}>
        <SmartImage
          src={Array.isArray(item.image) ? item.image[0] : item.image}
          alt={`${item.name} in ${item.area}`}
          fallback="/images/placeholders/service.svg"
          ratio="4 / 3"
          sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {item.verified && (
          <span className="svc-card__verified">
            <Icon name="check" size={12} sw={3} /> Verified
          </span>
        )}
        {item.isSample && (
          <span className="svc-card__verified svc-card__verified--muted">
            Sample
          </span>
        )}
        {item.featured && (
          <span className="svc-card__fav" title="Recommended">
            <Icon name="star" size={15} />
          </span>
        )}
      </Link>

      <div className="svc-card__body">
        <span className="svc-card__type">
          <Icon name={category.icon} size={13} sw={2.2} /> {category.name}
        </span>
        <h3 className="svc-card__title">
          <Link href={href}>{item.name}</Link>
        </h3>
        {item.summary && <p className="svc-card__summary">{item.summary}</p>}

        {shown.length > 0 && (
          <ul className="svc-card__tags">
            {shown.map((t) => (
              <li key={t}>{t}</li>
            ))}
            {extra > 0 && <li>+{extra} more</li>}
          </ul>
        )}

        <div className="svc-card__foot">
          {item.priceFrom ? (
            <p className="svc-card__price">
              From{" "}
              <strong>₹{Number(item.priceFrom).toLocaleString("en-IN")}</strong>
              {unit && <span>/{unit}</span>}
            </p>
          ) : (
            <p className="svc-card__price svc-card__price--na">
              Price on request
            </p>
          )}
          <div className="svc-card__actions">
            <a
              className="svc-btn svc-btn--call"
              href={hasPhone ? `tel:${digits}` : `${href}#enquiry`}
            >
              <Icon name="phone" size={15} /> Call Now
            </a>
            <a
              className="svc-btn svc-btn--wa"
              href={
                wa
                  ? `https://wa.me/${wa}?text=${encodeURIComponent(`Hi, I found ${item.name} on the Nashik Kumbh Mela Guide.`)}`
                  : `${href}#enquiry`
              }
              target={wa ? "_blank" : undefined}
              rel={wa ? "noopener noreferrer" : undefined}
            >
              <WhatsAppGlyph /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function WhatsAppGlyph() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.5-.4z" />
    </svg>
  );
}
