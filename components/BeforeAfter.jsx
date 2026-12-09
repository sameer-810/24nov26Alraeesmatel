'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MoveHorizontal } from 'lucide-react';
import { useI18n } from './LanguageProvider';

// Drag (or use arrow keys) to compare a blueprint rendering with the finished photo.
export default function BeforeAfter({ src, title, sizes, className = '' }) {
  const { t } = useI18n();
  const [position, setPosition] = useState(50);

  return (
    // The slider stays left-to-right in Arabic too, so the handle follows the range input.
    <div dir="ltr" className={`relative select-none overflow-hidden ${className}`}>
      <Image src={src} alt={t('{title}, finished work', { title })} fill sizes={sizes} className="object-cover" />

      <div aria-hidden="true" className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          className="object-cover [filter:grayscale(1)_invert(1)_sepia(1)_saturate(5)_hue-rotate(175deg)_contrast(1.15)_brightness(0.9)]"
        />
        <div className="blueprint-grid absolute inset-0" />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0" style={{ left: `${position}%` }}>
        <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-gold-sheen text-navy shadow-glow">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-navy/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur">
        {t('Blueprint')}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy backdrop-blur">
        {t('Delivered')}
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={t('Compare blueprint view and finished photo of {title}', { title })}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
