'use client';

import { useState } from 'react';
import Image from 'next/image';

const FALLBACK = '/images/extracted/hero-kitchen.jpg';

// next/image that swaps to a brochure photo if its source fails, so a card never shows an empty box.
export default function SafeImage({ src, fallback = FALLBACK, alt, ...props }) {
  const [current, setCurrent] = useState(src);
  return (
    <Image
      {...props}
      src={current}
      alt={alt}
      onError={() => {
        if (current !== fallback) setCurrent(fallback);
      }}
    />
  );
}
