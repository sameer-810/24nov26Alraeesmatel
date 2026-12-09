'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from './LanguageProvider';
import SafeImage from './ui/SafeImage';

// Main photo with thumbnails for one product. Used in the product dialog and on product pages.
export default function ProductGallery({ product, priority = false }) {
  const [index, setIndex] = useState(0);
  const { t } = useI18n();
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={product.gallery[index]}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <SafeImage
              src={product.gallery[index]}
              alt={t('{name}, photo {number} of {total}', { name: t(product.name), number: index + 1, total: product.gallery.length })}
              fill
              priority={priority && index === 0}
              sizes="(min-width: 768px) 480px, 90vw"
              className="object-contain p-6"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
        {product.gallery.map((src, i) => (
          <li key={src}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={t('Show photo {number}', { number: i + 1 })}
              aria-current={i === index}
              className={`relative block aspect-square w-full overflow-hidden rounded-xl border-2 bg-white transition-colors ${
                i === index ? 'border-gold' : 'border-slate-200 hover:border-gold-light'
              }`}
            >
              <SafeImage src={src} alt="" fill sizes="80px" className="object-contain p-1.5" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
