"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

// Import component styles
import "../styles/HeroSlider2.scss";
import Reveal from "./Reveal";
import SearchBar from "./SearchBar";

const HERO_SLIDES = [
  {
    src: "/images/ghats/ramkund.jpg",
    alt: "Nashik Kumbh Mela sacred ghats overview",
  },
  {
    src: "/images/attractions/trimbakeshwar-temple.jpg",
    alt: "Devotees gathering at the Godavari river",
  },
  {
    src: "/images/home/temple.jpg",
    alt: "Evening aarti and illumination at Ramkund",
  },
];

const HeroSlider_2 = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    console.log("Searching for:", searchQuery);
  };

  return (
    <section aria-label="Nashik Kumbh Mela 2027 Hero" className="hero-slider-2">
      {/* Background Swiper Slider */}
      <div className="hero-bg-swiper" aria-hidden="true">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          loop={true}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={900}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
          }}
          pagination={{
            el: ".hero-swiper-pagination",
            clickable: true,
          }}
          allowTouchMove={false}
          className="hero-swiper-instance"
        >
          {HERO_SLIDES.map((slide, index) => (
            <SwiperSlide key={index}>
              <img src={slide.src} alt={slide.alt} className="hero-slide-img" />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="hero-scrim" />
      </div>

      {/* Upper-Right Floating Callout */}
      <div className="hero-container hero-callout-row">
        <div className="hero-callout-wrap">
          <div className="hero-callout-line" aria-hidden="true" />
          <div className="hero-callout-card">
            <p className="hero-callout-title">Sacred Amrit Snan</p>
            <p className="hero-callout-sub">Ramkund &amp; Trimbakeshwar</p>
            <p className="hero-callout-date">Aug – Sep 2027</p>
          </div>
        </div>
      </div>

      {/* Bottom Foreground Content */}
      <div className="hero-container hero-bottom">
        <div className="hero-copy">
          {/* <div className="hero-eyebrow">
            <span>SIMHASTHA KUMBH · AMRIT SNAN: AUGUST – SEPTEMBER 2027</span>
          </div>

          <p className="hero-devanagari">नाशिक कुंभमेळा २०२७</p>

          <h1 className="hero-title">
            Nashik Kumbh
            <br />
            <span className="hero-title-accent">Mela 2027</span>
          </h1>

          <p className="hero-subtitle">
            A once-in-twelve-years confluence of faith, fire and the sacred
            Godavari. Plan your pilgrimage with verified stays, trusted guides
            and the city&apos;s most complete spiritual directory.
          </p> */}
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
              <h1 className="hero__title">Nashik Kumbh <span className="hero-title-accent">Mela 2027</span></h1>
            </Reveal>
            <Reveal y={24} delay={0.22}>
              <p className="hero__lead">
                A once-in-twelve-years confluence of faith, fire and the sacred
                Godavari. Plan your pilgrimage with verified stays, trusted
                guides and the city&apos;s most complete spiritual directory.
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
        </div>

        <div className="hero-actions-row">
          {/* <form
            role="search"
            onSubmit={handleSearch}
            className="hero-search-form"
          >
            <span className="hero-search-icon" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <input
              id="swiper-hero-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search hotels, ghats, routes, FAQs"
              placeholder="Search hotels, ghats, routes, FAQs..."
              className="hero-search-input"
            />
            <button
              type="submit"
              aria-label="Search"
              className="hero-search-btn"
            >
              Search
            </button>
          </form> */}

          <div className="hero-controls">
            <div
              className="hero-swiper-pagination"
              aria-label="Background slide indicators"
            />

            <a href="#explore" className="hero-scroll-link">
              <span className="hero-scroll-label">Scroll Down</span>
              <span className="hero-scroll-btn" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <polyline points="19 12 12 19 5 12" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider_2;
