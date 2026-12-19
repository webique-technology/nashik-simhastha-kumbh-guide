'use client';

import Image from 'next/image';
import { useState } from 'react';

/**
 * next/image with a built-in fallback. If the real photo is missing or fails
 * to load, a styled placeholder is shown instead of a broken image.
 * Always pass a meaningful `alt` (good for SEO and accessibility).
 */
export default function SmartImage({
  src,
  alt,
  fallback = '/images/home/hero-ghat.jpg',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  priority = false,
  className = '',
  ratio = '16 / 10',
}) {
  const [failed, setFailed] = useState(false);
  const finalSrc = !src || failed ? fallback : src;

  return (
    <div className={`smart-image ${className}`} style={{ aspectRatio: ratio }}>
      <Image
        src={finalSrc}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onError={() => setFailed(true)}
        style={{ objectFit: 'cover' }}
      />
    </div>
  );
}
