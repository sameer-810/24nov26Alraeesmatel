'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials, testimonialsAreSamples } from '@/data/content';
import { useI18n } from './LanguageProvider';
import SectionHeading from './ui/SectionHeading';

const INTERVAL = 6000;

export default function Testimonials() {
  const { t } = useI18n();
  const [[index, direction], setSlide] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const total = testimonials.length;

  const go = useCallback(
    (step) => setSlide(([current]) => [(current + step + total) % total, step]),
    [total],
  );

  useEffect(() => {
    if (paused || reduceMotion) return undefined;
    const timer = setTimeout(() => go(1), INTERVAL);
    return () => clearTimeout(timer);
  }, [index, paused, reduceMotion, go]);

  const item = testimonials[index];

  return (
    <section id="testimonials" className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div aria-hidden="true" className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
      <div className="container-page relative">
        <SectionHeading align="center" eyebrow={t('Testimonials')} title={t('What our clients say')} highlight={t('clients')} />
        {testimonialsAreSamples && process.env.NODE_ENV !== 'production' && (
          <p className="mx-auto mt-3 max-w-md rounded-lg bg-amber-50 px-3 py-2 text-center text-xs text-amber-800">
            Development note: these are sample testimonials. Replace them in data/content.js with real client quotes.
          </p>
        )}

        <div
          className="mx-auto mt-12 max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="border-metal relative min-h-[300px] overflow-hidden rounded-3xl p-8 shadow-card ring-1 ring-gold/30 sm:min-h-[260px] sm:p-12">
            <Quote aria-hidden="true" className="absolute end-6 top-6 h-16 w-16 text-gold/25" />
            <div aria-live={paused ? 'polite' : 'off'}>
              <AnimatePresence mode="wait" custom={direction}>
                <motion.figure
                  key={index}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -60 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <blockquote className="pe-10 font-display text-xl sm:pe-14 font-medium leading-relaxed text-navy sm:text-2xl">
                    &ldquo;{t(item.quote)}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="h-px w-10 bg-gold" aria-hidden="true" />
                    <span>
                      <span className="block font-display font-semibold text-navy">{t(item.author)}</span>
                      <span className="text-sm text-neutral-500">{t(item.place)}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-2">
              {testimonials.map((entry, i) => (
                <button
                  key={entry.quote}
                  type="button"
                  onClick={() => setSlide([i, i > index ? 1 : -1])}
                  aria-label={t('Show testimonial {number}', { number: i + 1 })}
                  aria-current={i === index}
                  className="flex h-6 items-center"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      i === index ? 'w-8 bg-gold' : 'w-3 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {[
                { step: -1, label: 'Previous testimonial', Icon: ChevronLeft },
                { step: 1, label: 'Next testimonial', Icon: ChevronRight },
              ].map(({ step, label, Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => go(step)}
                  aria-label={t(label)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-navy transition-colors hover:border-gold hover:bg-gold hover:text-navy"
                >
                  <Icon aria-hidden="true" className="h-5 w-5 rtl:-scale-x-100" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
