'use client';

import { motion } from 'framer-motion';

// Eyebrow + title + intro, revealed on scroll. `tone="dark"` for dark backgrounds.
export default function SectionHeading({ eyebrow, title, intro, align = 'left', tone = 'light', className = '' }) {
  const centered = align === 'center';
  const dark = tone === 'dark';
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}
    >
      {eyebrow && (
        <p
          className={`inline-flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.25em] ${
            dark ? 'text-brand-steel' : 'text-brand-red'
          }`}
        >
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
          dark ? 'text-white' : 'text-brand-deep'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? 'text-brand-steel' : 'text-neutral-600'}`}>
          {intro}
        </p>
      )}
    </motion.div>
  );
}
