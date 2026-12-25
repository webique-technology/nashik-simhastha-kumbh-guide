"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import "../styles/HeroSlider2.scss";
import Reveal from "./Reveal";
import SearchBar from "./SearchBar";
import { useLanguage } from "./LanguageContext";

const HeroSlider_2 = () => {
  const { locale, t } = useLanguage();
  const slides = [
    { src: "/images/ghats/ramkund.jpg", alt: t("hero.slideAlts.0") },
    {
      src: "/images/attractions/trimbakeshwar-temple.jpg",
      alt: t("hero.slideAlts.1"),
    },
    { src: "/images/home/temple.jpg", alt: t("hero.slideAlts.2") },
  ];

  return (
    <section aria-label={t("hero.sectionAria")} className="hero-slider-2">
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
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <img src={slide.src} alt={slide.alt} className="hero-slide-img" />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="hero-scrim" />
      </div>

      <div className="hero-container hero-callout-row">
        <div className="hero-callout-wrap">
          <div className="hero-callout-line" aria-hidden="true" />
          <div className="hero-callout-card">
            <p className="hero-callout-title">{t("hero.calloutTitle")}</p>
            <p className="hero-callout-sub">{t("hero.calloutSub")}</p>
            <p className="hero-callout-date">{t("hero.calloutDate")}</p>
          </div>
        </div>
      </div>

      <div className="hero-container hero-bottom">
        <div className="hero-copy">
          <div className="hero__content">
            <Reveal y={16}>
              <span className="badge">{t("hero.badge")}</span>
            </Reveal>
            <Reveal y={16} delay={0.08}>
              <p
                className="hero__deva"
                lang={locale === "hi" ? "hi-IN" : "mr-IN"}
              >
                {t("hero.deva")}
              </p>
            </Reveal>
            <Reveal y={24} delay={0.14}>
              <h1 className="hero__title">
                {t("hero.titlePart1")}{" "}
                <span className="hero-title-accent">
                  {t("hero.titlePart2")}
                </span>
              </h1>
            </Reveal>
            <Reveal y={24} delay={0.22}>
              <p className="hero__lead">{t("hero.lead")}</p>
            </Reveal>
            <Reveal y={24} delay={0.3}>
              <SearchBar />
            </Reveal>
          </div>
        </div>

        <div className="hero-actions-row">
          <div className="hero-controls">
            <div
              className="hero-swiper-pagination"
              aria-label={t("hero.paginationAria")}
            />

            <a href="#categories" className="hero-scroll-link">
              <span className="hero-scroll-label">{t("hero.scrollDown")}</span>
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
