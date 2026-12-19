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
import { AnimatedActionBtn } from "./ui/Buttons";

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
  const chips = [
    ["Amrit Snan Dates", "/kumbh-mela-dates"],
    ["Hotels", "/services/hotel"],
    ["Pandit", "/services/pandit-in-nashik"],
    ["Pooja Ghats", "/ghats"],
    ["How to Reach", "/how-to-reach"],
    ["FAQs", "/faq"],
  ];
  return (
    <section className="hero" id="top">
      <HeroBackdrop />
      <Hero3DLoader />
      <div className="container hero__inner">
        <div className="hero__content">
          <Reveal y={16}>
            <span className="badge">
              Simhastha Kumbh · Amrit Snan: August – September 2027
            </span>
          </Reveal>
          <Reveal y={16} delay={0.08}>
            <p className="hero__deva" lang="mr">
              नाशिक कुंभमेळा २०२७
            </p>
          </Reveal>
          <Reveal y={24} delay={0.14}>
            <h1 className="hero__title">Nashik Kumbh Mela 2027</h1>
          </Reveal>
          <Reveal y={24} delay={0.22}>
            <p className="hero__lead">
              A once-in-twelve-years confluence of faith, fire and the sacred
              Godavari. Plan your pilgrimage with verified stays, trusted guides
              and the city&apos;s most complete spiritual directory.
            </p>
          </Reveal>
          <Reveal y={24} delay={0.3}>
            <SearchBar />
            {/* <div className="chips">
              {chips.map(([label, href]) => (
                <Link key={label} href={href} className="chip">
                  {label}
                </Link>
              ))}
            </div> */}
          </Reveal>
        </div>
        {/* <Reveal className="hero__photo" y={18} delay={0.24}>
          <HeroSlider />
        </Reveal> */}
      </div>
    </section>
  );
}

/* ---------------- SPONSORS (looping strip, like the reference) ---------------- */
export function SponsorStrip({ sponsors = [] }) {
  if (!sponsors.length) return null;
  const loop = [...sponsors, ...sponsors, ...sponsors, ...sponsors];
  return (
    <div className="sponsor-strip" aria-label="Sponsors">
      <div className="container sponsor-strip__inner">
        <span className="sponsor-strip__label">Sponsored by</span>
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
  const items = [
    ["Services", "#categories"],
    ["Amrit Snan Dates", "#snan"],
    ["About Kumbh", "#about"],
    ["Attractions", "#attractions"],
    ["Pooja Ghats", "#ghats"],
    ["Plan Your Visit", "#plan"],
    ["QR Safety Band", "#qr"],
    ["FAQ", "#faq"],
  ];
  return (
    <nav className="quicknav" aria-label="Jump to section">
      <div className="container quicknav__inner">
        <span className="quicknav__label">Jump to</span>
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
  const dates = snan
    .map((s) => `${s.display} ${s.month.split(" ")[0].slice(0, 3)}`)
    .join(", ");
  const items = [
    "Simhastha Kumbh Mela 2027 at Nashik & Trimbakeshwar",
    `Amrit Snan dates: ${dates} 2027`,
    "Sacred ghats: Ramkund, Kapila, Ram Ghat, Tapovan, Goda Park and more",
    "Free QR safety wristbands for every family member",
    "Emergency 112 · Ambulance 108 · Tourist Helpline 1363",
    "Trimbakeshwar Jyotirlinga · Panchavati · Kalaram Mandir",
    "Verified hotels, pandits and travel services listed on this portal",
  ];
  const line = (
    <span>
      {items.map((t, i) => (
        <span key={i}>
          {t}
          <em aria-hidden="true">✦</em>
        </span>
      ))}
    </span>
  );
  return (
    <div className="ticker" role="region" aria-label="Updates">
      <span className="ticker__tag">UPDATES</span>
      <div className="ticker__track">
        <div className="ticker__move">
          {line}
          <span aria-hidden="true">{line}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 01 LISTING CATEGORIES (flat photo tiles, like the reference) ---------------- */
export function CategoryGroups({ groups }) {
  const categories = groups.flatMap((g) => g.categories);
  return (
    <section id="categories" className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow="01 · Plan Every Detail"
          title="Explore Listing Categories"
          text="From luxury hotels to humble dharamshalas, certified pandits to medical aid: every service a pilgrim needs, verified and in one place."
        />
        <div className="cat-grid">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 5) * 0.05}>
              <TiltCard className="tilt" max={7}>
                <Link
                  href={`/services/${c.slug}`}
                  className="cat-tile"
                  aria-label={`${c.name}: browse listings`}
                >
                  <SmartImage
                    src={c.image}
                    alt={`${c.name} for Nashik Kumbh Mela`}
                    fallback="/images/home/service.jpg"
                    ratio="auto"
                    sizes="(max-width: 768px) 50vw, 240px"
                  />
                  <span className="cat-tile__icon icon-absolute" aria-hidden="true">
                    <Icon name={c.icon} size={24} />
                  </span>
                  <span className="cat-tile__text">
                    <span className="cat-tile__name">{c.name}</span>
                    <span className="cat-tile__bi">
                      <span className="cat-tile__more">Browse listings →</span>
                      <span className="cat-tile__icon icon-relative" aria-hidden="true">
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
          Do not see your service?{" "}
          <Link href="/contact?subject=Business%20Listing">
            List your business
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ---------------- 02 AMRIT SNAN ---------------- */
export function SnanSection({ snan }) {
  return (
    <section id="snan" className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow="02 · Amrit Snan 2027"
          title="Three Sacred Dates. Two Holy Cities."
        />
        <div className="countdown-wrap">
          <p className="countdown-label">Countdown to the first Amrit Snan</p>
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
                    alt={`${s.label} Amrit Snan at Nashik Kumbh Mela 2027`}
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
          Always confirm dates with the official Kumbh authority before
          travelling. <Link href="/amrit-snan">Full schedule and tips</Link>
        </p>
      </div>
    </section>
  );
}

/* ---------------- 03 ABOUT ---------------- */
export function AboutSection() {
  return (
    <section id="about" className="section section--peach">
      <div className="container about">
        <Reveal className="about__text">
          <p className="eyebrow">03 · Your Local Guide to Kumbh 2027</p>
          <h2 className="h2">Where Heaven Touches the Godavari</h2>
          <p>
            The Nashik Kumbh Mela 2027, known as <em>Simhastha</em> because
            Jupiter enters the Leo (Simha) zodiac, is one of the four great
            Kumbh gatherings of India. Held once every twelve years on the banks
            of the holy Godavari, it turns Nashik and Trimbakeshwar into a
            glowing constellation of saffron, sacred fire and ancient chants.
          </p>
          <p>
            According to scripture, when the celestial pot of <em>Amrit</em> was
            carried across the heavens, four drops fell to earth: Prayagraj,
            Haridwar, Ujjain and Nashik. Bathing in the Godavari during this
            auspicious window is believed to liberate the soul from the cycle of
            birth and death.
          </p>
          <Link href="/about-kumbh" className="btn btn--primary">
            Read More
          </Link>
          {/* <AnimatedActionBtn
            as={Link}
            href="/about-kumbh"
            BtnTitle="Read More"
          /> */}
        </Reveal>
        <Reveal className="about__visual" delay={0.1}>
          {/* <div className="about__arch">
            <KalashViewerLoader />
          </div> */}
          <div className="about-sec-card-grid">
            {/* Card 1: Image Card */}
            <div className="about-sec-card image-card">
              <img
                src="/images/home/ram-kunda.webp"
                alt="Ramkund Ghat during Nashik Kumbh Mela"
                className="card-bg-img"
              />
              <div className="image-card-overlay">
                <span className="overlay-dot" aria-hidden="true" />
                <span>Ramkund · Holy Godavari</span>
              </div>
            </div>

            {/* Card 2: Orange / Saffron Highlight Card */}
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
                  <h4 className="card-title">Once Every 12 Years</h4>
                  <span className="card-subtitle">Simhastha Alignment</span>
                </div>
              </div>

              <p className="card-desc">
                Held when Jupiter enters Leo (Simha), uniting Nashik and
                Trimbakeshwar in sacred devotion.
              </p>

              <div className="card-footer">
                <a href="#about" className="card-pill-btn">
                  Learn More
                </a>
                <a
                  href="#about"
                  className="card-circle-btn"
                  aria-label="Learn more about Simhastha"
                >
                  →
                </a>
              </div>
            </div>

            {/* Card 3: White Card */}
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
                  <h4 className="card-title">The Sacred Amrit Drop</h4>
                  <span className="card-subtitle">Four Blessed Sites</span>
                </div>
              </div>

              <p className="card-desc">
                One of four blessed earthly sites where a celestial drop of
                Amrit fell.
              </p>

              <div className="card-footer">
                <a href="/akhadas" className="card-pill-btn">
                  Explore Sites
                </a>
                <a
                  href="/akhadas"
                  className="card-circle-btn"
                  aria-label="Explore sacred sites"
                >
                  →
                </a>
              </div>
            </div>

            {/* Card 4: Image Card */}
            <div className="about-sec-card image-card">
              <img
                src="/images/home/Trimbakeshwar-Jyotirlinga.webp"
                alt="Trimbakeshwar Temple and devotees"
                className="card-bg-img"
              />
              <div className="image-card-overlay">
                <span className="overlay-dot" aria-hidden="true" />
                <span>Trimbakeshwar · Jyotirlinga</span>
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
  const items = [
    {
      icon: "clock",
      image: "/images/pages/sadhus.jpg",
      title: "What is Kumbh Mela?",
      href: "/what-is-kumbh-mela",
      text: "The largest peaceful gathering on Earth: a confluence of faith, fire and the sacred rivers of Bharat.",
    },
    {
      icon: "book",
      image: "/images/pages/kumbh-crowd.jpg",
      title: "The History of Kumbh Mela",
      href: "/history",
      text: "A pilgrimage older than written memory, born of myth, carried by sadhus and renewed every twelve years.",
    },
    {
      icon: "waves",
      image: "/images/ghats/ramkund.jpg",
      title: "Amrit Snan: Dates and Full Schedule",
      href: "/amrit-snan",
      text: "The royal nectar bath. The precise celestial moments when bathing in the Godavari grants moksha. Three main dates, two sacred sites.",
    },
  ];
  return (
    <section id="story" className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow="04 · Understand the Kumbh"
          title="Begin With the Story"
          text="Before you plan the journey, know what you are walking into: what the Kumbh is, where it comes from, and the exact moments the river turns sacred."
        />
        <div className="grid grid--3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.1}>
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
                    <span className="link-strong">Read more →</span>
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
  return (
    <section id="attractions" className="section section--white">
      <div className="container">
        <SectionHeading
          eyebrow="05 · Beyond the Mela"
          title="Nashik's Timeless Attractions"
          text="Sacred temples, hidden ghats, sun-drenched vineyards and Hanuman's birthplace, all within a short drive of the Mela grounds."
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
            View All Attractions
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 06 GHATS ---------------- */
export function GhatsSection({ items }) {
  return (
    <section id="ghats" className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow="06 · Sacred Bathing Destinations"
          title="Pooja Ghats at Nashik Kumbh Mela"
          text="Discover the holiest ghats of the Godavari where pilgrims gather for sacred snan, rituals, deep daan and spiritual ceremonies during the divine Simhastha Kumbh Mela."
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
            View All Sacred Ghats
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 07 QR BAND ---------------- */
export function QrSection() {
  const tags = [
    "Easy Identification",
    "Family Safety",
    "Emergency Support",
    "100% Free",
  ];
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
              <span className="badge badge--light">
                07 · Pilgrim Safety Initiative
              </span>
              <h2 className="h2">Get Free QR Safety Bands Before You Travel</h2>
              <p>
                Request free official QR wristbands for every member of your
                family, delivered to your home. Designed to help families stay
                connected, safe and easily traceable during the massive crowds
                of Nashik Kumbh Mela 2027.
              </p>
              <ul className="qr__tags">
                {tags.map((t) => (
                  <li key={t}>
                    <Icon name="check" size={16} /> {t}
                  </li>
                ))}
              </ul>
              <Link
                href="/request-qr-band"
                className="btn btn--primary btn--large"
              >
                Request a QR Band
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
  return (
    <section id="faq" className="section section--cream">
      <div className="container container--narrow">
        <SectionHeading
          eyebrow="08 · Good to Know"
          title="Frequently Asked Questions"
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
            View All FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- STATS BAND ---------------- */
export function StatsBand() {
  const stats = [
    [12, "Years between each Simhastha"],
    [3, "Amrit Snan dates in 2027"],
    [13, "Akhadas lead the processions"],
    [12, "Sacred ghats on the Godavari"],
  ];

  return (
    <section className="stats-band" aria-label="Kumbh at a glance">
      <div className="container stats">
        {stats.map(([n, l], i) => (
          <Reveal key={l} delay={i * 0.08} className="stat">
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
  const items = [
    {
      icon: "calendar",
      title: "Kumbh Mela Dates",
      text: "Amrit Snan schedule and calendar",
      href: "/kumbh-mela-dates",
    },
    {
      icon: "map",
      title: "How to Reach",
      text: "Train, flight, road and bus routes",
      href: "/how-to-reach",
    },
    {
      icon: "hotel",
      title: "Where to Stay",
      text: "Hotels, lodges and tent camps",
      href: "/where-to-stay",
    },
    {
      icon: "parking",
      title: "Kumbh Parking",
      text: "Parking hubs and shuttle buses",
      href: "/kumbh-parking",
    },
    {
      icon: "flag",
      title: "The Akhadas",
      text: "Saints who lead the royal bath",
      href: "/akhadas",
    },
    {
      icon: "pandit",
      title: "Local Services",
      text: "Pandits, cabs, food and hospitals",
      href: "/local-services",
    },
    {
      icon: "shield",
      title: "Safety & Emergency",
      text: "Helplines and crowd safety tips",
      href: "/emergency",
    },
    {
      icon: "book",
      title: "Quick Guide",
      text: "Your step-by-step planner",
      href: "/quick-guide",
    },
  ];
  return (
    <section id="plan" className="section section--peach">
      <div className="container">
        <SectionHeading
          eyebrow="Plan Your Visit"
          title="Everything You Need, One Tap Away"
          text="Routes, stays, parking, safety and rituals: practical guides written by our local team in Nashik."
        />
        <div className="plan-grid">
          {items.map((it, i) => (
            <Reveal key={it.href} delay={(i % 4) * 0.05}>
              <Link href={it.href} className="plan-item">
                <span className="plan-item__icon">
                  <Icon name={it.icon} size={24} />
                </span>
                <span>
                  <strong>{it.title}</strong>
                  <span>{it.text}</span>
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
  if (!posts.length) return null;
  return (
    <section id="blog" className="section section--white">
      <div className="container">
        <SectionHeading
          eyebrow="From the Blog"
          title="Guides for Pilgrims"
          text="Packing lists, darshan tips and planning advice for the Simhastha."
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
            Read the Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
