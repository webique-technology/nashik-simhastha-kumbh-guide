"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SmartImage from "@/components/SmartImage";

export default function ListingGallery({ image, altPrefix }) {
  const images = Array.isArray(image) ? image : image ? [image] : [];
  const isGrid = Array.isArray(image) && image.length > 1;

  const [activeIndex, setActiveIndex] = useState(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(
    (e) => {
      e?.stopPropagation();
      setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
    },
    [images.length],
  );

  const showNext = useCallback(
    (e) => {
      e?.stopPropagation();
      setActiveIndex((prev) => (prev + 1) % images.length);
    },
    [images.length],
  );

  // Keyboard navigation (Escape, ArrowLeft, ArrowRight) & body scroll lock
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (images.length > 1) {
        if (e.key === "ArrowLeft") showPrev();
        if (e.key === "ArrowRight") showNext();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, images.length, closeLightbox, showPrev, showNext]);

  if (images.length === 0) return null;

  return (
    <>
      {isGrid ? (
        <div className="detail-page-image-grid">
          {images.slice(0, 3).map((imgSrc, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="detail-page-image-grid__item detail-page-image-trigger"
              aria-label={`View image ${index + 1} of ${images.length}`}
            >
              <SmartImage
                src={imgSrc}
                alt={`${altPrefix} - ${index + 1}`}
                fallback="/images/placeholders/service.svg"
                priority={index === 0}
                sizes={
                  index === 0
                    ? "(max-width: 768px) 100vw, 45vw"
                    : "(max-width: 768px) 100vw, 22vw"
                }
                className="smart-image--grid"
              />
              {/* Show "+X more" badge on the 3rd tile if there are more than 3 photos */}
              {index === 2 && images.length > 3 && (
                <span className="detail-page-image-grid__more">
                  +{images.length - 3} more
                </span>
              )}
            </button>
          ))}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          className="detail-page-image-single detail-page-image-trigger"
          aria-label="Open image in full screen"
        >
          <SmartImage
            src={images[0]}
            alt={altPrefix}
            fallback="/images/placeholders/service.svg"
            ratio="16 / 9"
            priority
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="smart-image--hero"
          />
        </button>
      )}

      {/* Lightbox Modal */}
      {activeIndex !== null && (
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery lightbox"
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="image-lightbox__close"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <X size={24} />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              className="image-lightbox__nav image-lightbox__nav--prev"
              onClick={showPrev}
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          <div
            className="image-lightbox__stage"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[activeIndex]}
              alt={`${altPrefix} - ${activeIndex + 1}`}
              className="image-lightbox__img"
            />
            {images.length > 1 && (
              <div className="image-lightbox__counter">
                {activeIndex + 1} / {images.length}
              </div>
            )}
          </div>

          {images.length > 1 && (
            <button
              type="button"
              className="image-lightbox__nav image-lightbox__nav--next"
              onClick={showNext}
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          )}
        </div>
      )}
    </>
  );
}
