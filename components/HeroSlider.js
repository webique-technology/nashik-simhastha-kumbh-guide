'use client';

import { useEffect, useState } from 'react';
import SmartImage from './SmartImage';

const slides = [
  {
    src: '/images/ghats/ramkund.jpg',
    alt: 'Evening Goda Aarti at Ramkund on the Godavari, Nashik',
    label: 'Ramkund, Nashik',
  },
  {
    src: '/images/attractions/trimbakeshwar-temple.jpg',
    alt: 'Trimbakeshwar Jyotirlinga temple',
    label: 'Trimbakeshwar',
  },
  {
    src: '/images/pages/kumbh-crowd.jpg',
    alt: 'Akhada procession crossing a pontoon bridge at the Kumbh Mela',
    label: 'Kumbh procession',
  },
  {
    src: '/images/home/hero-ghat.jpg',
    alt: 'Pilgrims beside a sacred river ghat',
    label: 'Sacred ghats',
  },
  {
    src: '/images/home/temple.jpg',
    alt: 'A historic temple near Nashik',
    label: 'Divine darshan',
  },
  {
    src: '/images/home/ghat.jpg',
    alt: 'Godavari river and pilgrimage destination',
    label: 'Holy Godavari',
  },
  {
    src: '/images/home/hill.jpg',
    alt: 'Scenic Sahyadri hills near Nashik',
    label: 'Sacred landscapes',
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const showPrevious = () => {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  return (
    <div className="hero-slider" aria-roledescription="carousel" aria-label="Nashik pilgrimage highlights">
      <div className="hero__photo-main">
        {slides.map((slide, index) => (
          <div
            key={slide.src}
            className={`hero-slider__slide ${index === active ? 'is-active' : ''}`}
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
        <button type="button" className="hero-slider__arrow" onClick={showPrevious} aria-label="Previous banner">
          ←
        </button>
        <div className="hero-slider__dots" aria-label="Choose a banner">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide.src}
              className={index === active ? 'is-active' : ''}
              onClick={() => setActive(index)}
              aria-label={`Show banner ${index + 1}: ${slide.label}`}
              aria-current={index === active ? 'true' : undefined}
            />
          ))}
        </div>
        <button type="button" className="hero-slider__arrow" onClick={showNext} aria-label="Next banner">
          →
        </button>
      </div>
    </div>
  );
}
