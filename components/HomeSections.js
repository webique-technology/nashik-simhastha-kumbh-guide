"use client";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import Icon from "./Icon";
import SearchBar from "./SearchBar";
import Countdown from "./Countdown";
import Hero3DLoader from "./three/Hero3DLoader";
import KalashViewerLoader from "./three/KalashViewerLoader";
import SmartImage from "./SmartImage";
import HeroSlider from "./HeroSlider";
import { AttractionCard, GhatCard } from "./Cards";
import PostCard from "./PostCard";
import { Counter } from "./ui/counter";
import { useLanguage } from "./LanguageContext";

/* ---------------- HERO ---------------- */
function HeroBackdrop() {
  return (
    <svg
      className="hero__backdrop"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <circle cx="720" cy="330" r="420" fill="#FFDDAE" fillOpacity="0.55" />
      <circle cx="720" cy="330" r="320" fill="#FFD08F" fillOpacity="0.6" />
      <circle cx="720" cy="330" r="220" fill="#FFC074" fillOpacity="0.7" />
      <circle cx="720" cy="330" r="130" fill="#F29A38" />
      <path
        d="M0 760 L0 600 L60 600 L60 570 L90 570 L90 530 L110 470 L130 530 L130 570 L160 570 L160 600 L300 600 L300 560 L330 560 L330 510 L350 450 L370 510 L370 560 L400 560 L400 600 L560 600 L560 580 L600 580 L600 550 L620 550 L620 520 L640 520 L640 550 L660 550 L660 580 L700 580 L700 600 L880 600 L880 550 L910 550 L910 500 L930 440 L950 500 L950 550 L980 550 L980 600 L1120 600 L1120 570 L1150 570 L1150 530 L1170 480 L1190 530 L1190 570 L1220 570 L1220 600 L1440 600 L1440 760 Z"
        fill="#E3A56F"
        fillOpacity="0.75"
      />
      <path
        d="M0 760 L0 650 L1440 650 L1440 760 Z"
        fill="#D58A55"
        fillOpacity="0.55"
      />
      <path
        className="hero__wave"
        d="M0 675 Q 90 665 180 675 T 360 675 T 540 675 T 720 675 T 900 675 T 1080 675 T 1260 675 T 1440 675"
        fill="none"
        stroke="#FFF3DE"
        strokeWidth="2"
      />
      <path
        className="hero__wave hero__wave--2"
        d="M0 705 Q 90 695 180 705 T 360 705 T 540 705 T 720 705 T 900 705 T 1080 705 T 1260 705 T 1440 705"
        fill="none"
        stroke="#FFF3DE"
        strokeWidth="2"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

export function HeroSection({ sponsors = [] }) {
  const { t } = useLanguage();
  return (
    <section className="hero" id="top">
      <HeroBackdrop />
      <Hero3DLoader />
      <div className="container hero__inner">
        <div className="hero__content">
          <Reveal y={16}>
            <span className="badge">{t("hero.badge")}</span>
          </Reveal>
          <Reveal y={16} delay={0.08}>
            <p className="hero__deva" lang="mr">
              {t("hero.deva")}
            </p>
          </Reveal>
          <Reveal y={24} delay={0.14}>
            <h1 className="hero__title">{t("hero.title")}</h1>
          </Reveal>
          <Reveal y={24} delay={0.22}>
            <p className="hero__lead">{t("hero.lead")}</p>
          </Reveal>
          <Reveal y={24} delay={0.3}>
            <SearchBar />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SPONSORS ---------------- */
export function SponsorStrip({ sponsors = [] }) {
  const { t } = useLanguage();
  if (!sponsors.length) return null;
  const loop = [...sponsors, ...sponsors, ...sponsors, ...sponsors];
  return (
    <div className="sponsor-strip" aria-label={t("home.sponsorsAria")}>
      <div className="container sponsor-strip__inner">
        <span className="sponsor-strip__label">{t("home.sponsoredBy")}</span>
        <div className="sponsor-strip__track">
          <div className="sponsor-strip__move">
            {loop.map((s, i) => (
              <span
                className="sponsor-strip__item"
                key={i}
                aria-hidden={i >= sponsors.length}
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- QUICK NAV + TICKER ---------------- */
export function QuickNav() {
  const { t } = useLanguage();
  const items = [
    [t("home.quickNav.services"), "#categories"],
    [t("home.quickNav.snan"), "#snan"],
    [t("home.quickNav.about"), "#about"],
    [t("home.quickNav.attractions"), "#attractions"],
    [t("home.quickNav.ghats"), "#ghats"],
    [t("home.quickNav.plan"), "#plan"],
    [t("home.quickNav.qr"), "#qr"],
    [t("home.quickNav.faq"), "#faq"],
  ];
  return (
    <nav className="quicknav" aria-label={t("home.quickNavAria")}>
      <div className="container quicknav__inner">
        <span className="quicknav__label">{t("home.jumpTo")}</span>
        {items.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function Ticker({ snan }) {
  const { t } = useLanguage();
  const dates = snan
    .map((s) => `${s.display} ${s.month.split(" ")[0].slice(0, 3)}`)
    .join(", ");
  const rawItems = t("home.tickerItems");
  const items = Array.isArray(rawItems)
    ? rawItems.map((line) => line.replace("{dates}", dates))
    : [];
  const line = (
    <span>
      {items.map((text, i) => (
        <span key={i}>
          {text}
          <em aria-hidden="true">✦</em>
        </span>
      ))}
    </span>
  );
  return (
    <div className="ticker" role="region" aria-label={t("home.updatesAria")}>
      <span className="ticker__tag">{t("home.updatesTag")}</span>
      <div className="ticker__track">
        <div className="ticker__move">
          {line}
          <span aria-hidden="true">{line}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 01 LISTING CATEGORIES ---------------- */
export function CategoryGroups({ groups }) {
  const { t } = useLanguage();
  const categories = groups.flatMap((g) => g.categories);
  return (
    <section id="categories" className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow={t("home.categories.eyebrow")}
          title={t("home.categories.title")}
          text={t("home.categories.text")}
        />
        <div className="cat-grid">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 5) * 0.05}>
              <TiltCard className="tilt" max={7}>
                <Link
                  href={`/services/${c.slug}`}
                  className="cat-tile"
                  aria-label={t("home.categories.tileAria", { name: c.name })}
                >
                  <SmartImage
                    src={c.image}
                    alt={t("home.categories.tileAlt", { name: c.name })}
                    fallback="/images/home/service.jpg"
                    ratio="auto"
                    sizes="(max-width: 768px) 50vw, 240px"
                  />
                  <span
                    className="cat-tile__icon icon-absolute"
                    aria-hidden="true"
                  >
                    <Icon name={c.icon} size={24} />
                  </span>
                  <span className="cat-tile__text">
                    <span className="cat-tile__name">{c.name}</span>
                    <span className="cat-tile__bi">
                      <span className="cat-tile__more">
                        {t("home.categories.browse")}
                      </span>
                      <span
                        className="cat-tile__icon icon-relative"
                        aria-hidden="true"
                      >
                        <Icon name={c.icon} size={24} />
                      </span>
                    </span>
                  </span>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <p className="center muted-p">
          {t("home.categories.missingPrefix")}{" "}
          <Link href="/contact?subject=Business%20Listing">
            {t("home.categories.missingLink")}
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ---------------- 02 AMRIT SNAN ---------------- */
export function SnanSection({ snan }) {
  const { t } = useLanguage();
  return (
    <section id="snan" className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow={t("home.snan.eyebrow")}
          title={t("home.snan.title")}
        />
        <div className="countdown-wrap">
          <p className="countdown-label">{t("home.snan.countdownLabel")}</p>
          <Countdown target={`${snan[0].start}T00:00:00+05:30`} />
        </div>
        <div className="grid grid--3">
          {snan.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1}>
              <TiltCard className="tilt">
                <article className="snan-card">
                  <SmartImage
                    src={
                      i === 0
                        ? "/images/home/ghat.jpg"
                        : i === 1
                          ? "/images/home/temple.jpg"
                          : "/images/home/hero-ghat.jpg"
                    }
                    alt={t("home.snan.imgAlt", { label: s.label })}
                    fallback="/images/placeholders/ghat.svg"
                    ratio="16 / 7"
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="snan-card__image"
                  />
                  <div className="snan-card__top">
                    <span className="snan-card__label">{s.label}</span>
                    <span className="snan-card__date">{s.display}</span>
                    <span className="snan-card__month">{s.month}</span>
                  </div>
                  <p>{s.note}</p>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <p className="center muted-p">
          {t("home.snan.confirmNote")}{" "}
          <Link href="/amrit-snan">{t("home.snan.fullSchedule")}</Link>
        </p>
      </div>
    </section>
  );
}

/* ---------------- 03 ABOUT ---------------- */
export function AboutSection() {
  const { t } = useLanguage();
  return (
    <section id="about" className="section section--peach">
      <div className="container about">
        <Reveal className="about__text">
          <p className="eyebrow">{t("home.about.eyebrow")}</p>
          <h2 className="h2">{t("home.about.title")}</h2>
          <p>{t("home.about.p1")}</p>
          <p>{t("home.about.p2")}</p>
          <Link href="/about-kumbh" className="btn btn--primary">
            {t("home.about.readMore")}
          </Link>
        </Reveal>
        <Reveal className="about__visual" delay={0.1}>
          <div className="about-sec-card-grid">
            <div className="about-sec-card image-card">
              <img
                src="/images/home/ram-kunda.webp"
                alt={t("home.about.card1Alt")}
                className="card-bg-img"
              />
              <div className="image-card-overlay">
                <span className="overlay-dot" aria-hidden="true" />
                <span>{t("home.about.card1Label")}</span>
              </div>
            </div>

            <div className="about-sec-card accent-card">
              <div className="card-header">
                <div className="card-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 11h-4V7h2v4h2z" />
                  </svg>
                </div>
                <div className="card-header-text">
                  <h4 className="card-title">{t("home.about.card2Title")}</h4>
                  <span className="card-subtitle">
                    {t("home.about.card2Sub")}
                  </span>
                </div>
              </div>
              <p className="card-desc">{t("home.about.card2Desc")}</p>
              <div className="card-footer">
                <a href="#about" className="card-pill-btn">
                  {t("home.about.card2Btn")}
                </a>
                <a
                  href="#about"
                  className="card-circle-btn"
                  aria-label={t("home.about.card2Aria")}
                >
                  →
                </a>
              </div>
            </div>

            <div className="about-sec-card light-card">
              <div className="card-header">
                <div className="card-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                </div>
                <div className="card-header-text">
                  <h4 className="card-title">{t("home.about.card3Title")}</h4>
                  <span className="card-subtitle">
                    {t("home.about.card3Sub")}
                  </span>
                </div>
              </div>
              <p className="card-desc">{t("home.about.card3Desc")}</p>
              <div className="card-footer">
                <a href="/akhadas" className="card-pill-btn">
                  {t("home.about.card3Btn")}
                </a>
                <a
                  href="/akhadas"
                  className="card-circle-btn"
                  aria-label={t("home.about.card3Aria")}
                >
                  →
                </a>
              </div>
            </div>

            <div className="about-sec-card image-card">
              <img
                src="/images/home/Trimbakeshwar-Jyotirlinga.webp"
                alt={t("home.about.card4Alt")}
                className="card-bg-img"
              />
              <div className="image-card-overlay">
                <span className="overlay-dot" aria-hidden="true" />
                <span>{t("home.about.card4Label")}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- 04 STORY ---------------- */
export function StorySection() {
  const { t } = useLanguage();
  const items = [
    {
      icon: "clock",
      image: "/images/pages/sadhus.jpg",
      title: t("home.story.items.0.title"),
      href: "/what-is-kumbh-mela",
      text: t("home.story.items.0.text"),
    },
    {
      icon: "book",
      image: "/images/pages/kumbh-crowd.jpg",
      title: t("home.story.items.1.title"),
      href: "/history",
      text: t("home.story.items.1.text"),
    },
    {
      icon: "waves",
      image: "/images/ghats/ramkund.jpg",
      title: t("home.story.items.2.title"),
      href: "/amrit-snan",
      text: t("home.story.items.2.text"),
    },
  ];
  return (
    <section id="story" className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow={t("home.story.eyebrow")}
          title={t("home.story.title")}
          text={t("home.story.text")}
        />
        <div className="grid grid--3">
          {items.map((it, i) => (
            <Reveal key={it.href} delay={i * 0.1}>
              <TiltCard className="tilt">
                <Link href={it.href} className="story-card">
                  <SmartImage
                    src={it.image}
                    alt={it.title}
                    fallback="/images/placeholders/temple.svg"
                    ratio="16 / 9"
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="story-card__media"
                  />
                  <div className="story-card__body">
                    <span className="story-card__icon">
                      <Icon name={it.icon} size={26} />
                    </span>
                    <h3>{it.title}</h3>
                    <p className="line-clamp-3">{it.text}</p>
                    <span className="link-strong">
                      {t("home.story.readMore")}
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 05 ATTRACTIONS ---------------- */
export function AttractionsSection({ items }) {
  const { t } = useLanguage();
  return (
    <section id="attractions" className="section section--white">
      <div className="container">
        <SectionHeading
          eyebrow={t("home.attractions.eyebrow")}
          title={t("home.attractions.title")}
          text={t("home.attractions.text")}
        />
        <div className="grid grid--3">
          {items.slice(0, 6).map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.08}>
              <AttractionCard item={a} />
            </Reveal>
          ))}
        </div>
        <div className="center">
          <Link href="/attractions" className="btn btn--outline">
            {t("home.attractions.viewAll")}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 06 GHATS ---------------- */
export function GhatsSection({ items }) {
  const { t } = useLanguage();
  return (
    <section id="ghats" className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow={t("home.ghats.eyebrow")}
          title={t("home.ghats.title")}
          text={t("home.ghats.text")}
        />
        <div className="grid grid--2">
          {items.slice(0, 6).map((g, i) => (
            <Reveal key={g.slug} delay={(i % 2) * 0.08}>
              <GhatCard item={g} />
            </Reveal>
          ))}
        </div>
        <div className="center">
          <Link href="/ghats" className="btn btn--outline">
            {t("home.ghats.viewAll")}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 07 QR BAND ---------------- */
export function QrSection() {
  const { t } = useLanguage();
  const rawTags = t("home.qr.tags");
  const tags = Array.isArray(rawTags) ? rawTags : [];
  return (
    <section id="qr" className="section section--white">
      <div className="container">
        <Reveal>
          <div className="qr">
            <svg
              className="qr__rings"
              viewBox="0 0 1200 400"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <circle
                cx="600"
                cy="200"
                r="200"
                fill="none"
                stroke="#F5C98F"
                strokeWidth="2"
              />
              <circle
                cx="600"
                cy="200"
                r="140"
                fill="none"
                stroke="#F5C98F"
                strokeWidth="2"
              />
              <circle
                cx="600"
                cy="200"
                r="80"
                fill="none"
                stroke="#F5C98F"
                strokeWidth="2"
              />
            </svg>
            <div className="qr__content">
              <span className="badge badge--light">{t("home.qr.badge")}</span>
              <h2 className="h2">{t("home.qr.title")}</h2>
              <p>{t("home.qr.text")}</p>
              <ul className="qr__tags">
                {tags.map((tag) => (
                  <li key={tag}>
                    <Icon name="check" size={16} /> {tag}
                  </li>
                ))}
              </ul>
              <Link
                href="/request-qr-band"
                className="btn btn--primary btn--large"
              >
                {t("home.qr.cta")}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function FaqSection({ faqs }) {
  const { t } = useLanguage();
  return (
    <section id="faq" className="section section--cream">
      <div className="container container--narrow">
        <SectionHeading
          eyebrow={t("home.faq.eyebrow")}
          title={t("home.faq.title")}
        />
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
        <div className="center">
          <Link href="/faq" className="btn btn--outline">
            {t("home.faq.viewAll")}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- STATS BAND ---------------- */
export function StatsBand() {
  const { t } = useLanguage();
  const stats = [
    [12, t("home.stats.years")],
    [3, t("home.stats.snan")],
    [13, t("home.stats.akhadas")],
    [12, t("home.stats.ghats")],
  ];

  return (
    <section className="stats-band" aria-label={t("home.stats.aria")}>
      <div className="container stats">
        {stats.map(([n, l], i) => (
          <Reveal key={i} delay={i * 0.08} className="stat">
            <span className="stat__num">
              <Counter to={n} />
              {i === 3 && n === 12 && "+"}
            </span>
            <span className="stat__label">{l}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- PLAN YOUR VISIT ---------------- */
export function PlanSection() {
  const { t } = useLanguage();
  const items = [
    { icon: "calendar", key: "dates", href: "/kumbh-mela-dates" },
    { icon: "map", key: "reach", href: "/how-to-reach" },
    { icon: "hotel", key: "stay", href: "/where-to-stay" },
    { icon: "parking", key: "parking", href: "/kumbh-parking" },
    { icon: "flag", key: "akhadas", href: "/akhadas" },
    { icon: "pandit", key: "services", href: "/local-services" },
    { icon: "shield", key: "emergency", href: "/emergency" },
    { icon: "book", key: "quickGuide", href: "/quick-guide" },
  ];
  return (
    <section id="plan" className="section section--peach">
      <div className="container">
        <SectionHeading
          eyebrow={t("home.plan.eyebrow")}
          title={t("home.plan.title")}
          text={t("home.plan.text")}
        />
        <div className="plan-grid">
          {items.map((it, i) => (
            <Reveal key={it.href} delay={(i % 4) * 0.05}>
              <Link href={it.href} className="plan-item">
                <span className="plan-item__icon">
                  <Icon name={it.icon} size={24} />
                </span>
                <span>
                  <strong>{t(`home.plan.items.${it.key}.title`)}</strong>
                  <span>{t(`home.plan.items.${it.key}.text`)}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- BLOG ---------------- */
export function BlogSection({ posts = [] }) {
  const { t } = useLanguage();
  if (!posts.length) return null;
  return (
    <section id="blog" className="section section--white">
      <div className="container">
        <SectionHeading
          eyebrow={t("home.blog.eyebrow")}
          title={t("home.blog.title")}
          text={t("home.blog.text")}
        />
        <div className="grid grid--3">
          {posts.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
        <div className="center">
          <Link href="/blog" className="btn btn--outline">
            {t("home.blog.readBlog")}
          </Link>
        </div>
      </div>
    </section>
  );
}
