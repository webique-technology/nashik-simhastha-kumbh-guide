import Breadcrumbs from "./Breadcrumbs";
import SmartImage from "./SmartImage";

/**
 * Header band used on every inner page.
 * With an image: full-bleed photo banner with a warm overlay.
 * Without: soft saffron band with mandala rings.
 */
export default function PageHero({
  eyebrow,
  title,
  intro,
  crumbs = [],
  image,
  imageAlt,
  meta = [],
  children,
}) {
  const hasImage = image && !image.endsWith(".svg");
  return (
    <section className={`page-hero ${hasImage ? "page-hero--image" : ""}`}>
      {hasImage ? (
        <div className="page-hero__bg">
          <SmartImage
            src={image}
            alt={imageAlt || title}
            ratio="auto"
            priority
            sizes="100vw"
            fallback="/images/home/hero-ghat.jpg"
          />
        </div>
      ) : (
        <svg
          className="page-hero__rings"
          viewBox="0 0 600 600"
          aria-hidden="true"
        >
          {[280, 220, 160, 100].map((r) => (
            <circle
              key={r}
              cx="300"
              cy="300"
              r={r}
              fill="none"
              stroke="#F5C98F"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
          ))}
        </svg>
      )}
      <div className="container page-hero__inner">
        <Breadcrumbs items={crumbs} />
        <div className="page-hero__copy">
          {/* {eyebrow && <p className="eyebrow">{eyebrow}</p>} */}
          <h1 className="page-hero__title">{title}</h1>
          {intro && <p className="page-hero__intro">{intro}</p>}
          {/* {meta.length > 0 && (
            <ul className="page-hero__meta">
              {meta.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          )} */}
          {children}
        </div>
      </div>
    </section>
  );
}
