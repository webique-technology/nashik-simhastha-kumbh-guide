"use client";

import { useEffect, useState } from "react";
import SmartImage from "./SmartImage";
import { useLanguage } from "./LanguageContext";

const SLIDE_SRCS = [
  "/images/ghats/ramkund.jpg",
  "/images/attractions/trimbakeshwar-temple.jpg",
  "/images/pages/kumbh-crowd.jpg",
  "/images/home/hero-ghat.jpg",
  "/images/home/temple.jpg",
  "/images/home/ghat.jpg",
  "/images/home/hill.jpg",
];

export default function HeroSlider() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  const slides = SLIDE_SRCS.map((src, i) => ({
    src,
    alt: t(`heroSlider.slides.${i}.alt`),
    label: t(`heroSlider.slides.${i}.label`),
  }));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const showPrevious = () => {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  return (
    <div
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label={t("heroSlider.aria")}
    >
      <div className="hero__photo-main">
        {slides.map((slide, index) => (
          <div
            key={slide.src}
            className={`hero-slider__slide ${index === active ? "is-active" : ""}`}
            aria-hidden={index !== active}
          >
            <SmartImage
              key={`${slide.src}-${index}`}
              src={slide.src}
              alt={slide.alt}
              fallback="/images/placeholders/ghat.svg"
              ratio="4 / 5"
              sizes="(max-width: 768px) 100vw, 430px"
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      <div className="hero__photo-note">
        <span>2027</span>
        <strong>{slides[active].label}</strong>
      </div>

      <div className="hero-slider__controls">
        <button
          type="button"
          className="hero-slider__arrow"
          onClick={showPrevious}
          aria-label={t("heroSlider.prev")}
        >
          ←
        </button>
        <div className="hero-slider__dots" aria-label={t("heroSlider.choose")}>
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide.src}
              className={index === active ? "is-active" : ""}
              onClick={() => setActive(index)}
              aria-label={t("heroSlider.showBanner", {
                index: index + 1,
                label: slide.label,
              })}
              aria-current={index === active ? "true" : undefined}
            />
          ))}
        </div>
        <button
          type="button"
          className="hero-slider__arrow"
          onClick={showNext}
          aria-label={t("heroSlider.next")}
        >
          →
        </button>
      </div>
    </div>
  );
}
