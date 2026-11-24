'use client';

import { motion } from 'framer-motion';
import LuxeDivider from './LuxeDivider';

// Wraps the first occurrence of `highlight` in the title with shimmering gold text.
function Title({ title, highlight }) {
  const at = highlight ? title.indexOf(highlight) : -1;
  if (at < 0) return title;
  return (
    <>
      {title.slice(0, at)}
      <span className="text-gold animate-shimmer">{highlight}</span>
      {title.slice(at + highlight.length)}
    </>
  );
}

// Gold eyebrow + serif title + gold diamond rule + intro, revealed on scroll. `tone="dark"` for dark backgrounds.
export default function SectionHeading({ eyebrow, title, highlight, intro, align = 'left', tone = 'light', className = '' }) {
  const centered = align === 'center';
  const dark = tone === 'dark';
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}
    >
      {eyebrow && (
        <p
          className={`font-display text-xs font-semibold uppercase tracking-[0.35em] ${dark ? 'text-gold-light' : 'text-gold-deep'}`}
        >
          &mdash; {eyebrow} &mdash;
        </p>
      )}
      <h2
        className={`mt-4 font-luxe text-3xl font-bold leading-tight tracking-wide sm:text-4xl lg:text-5xl ${
          dark ? 'text-white' : 'text-navy'
        }`}
      >
        <Title title={title} highlight={highlight} />
      </h2>
      <LuxeDivider className={`mt-5 ${centered ? 'mx-auto' : ''}`} />
      {intro && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? 'text-brand-steel' : 'text-slate-600'}`}>
          {intro}
        </p>
      )}
    </motion.div>
  );
}
