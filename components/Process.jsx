'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processSteps } from '@/data/content';
import { useI18n } from './LanguageProvider';
import Icon from './ui/Icon';
import SectionHeading from './ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

// 4-step timeline: the connecting line draws with scroll, cards flip up in 3D.
export default function Process() {
  const { t } = useI18n();
  const root = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      { desktop: '(min-width: 1024px)', reduce: '(prefers-reduced-motion: reduce)' },
      ({ conditions }) => {
        if (conditions.reduce) return;
        const axis = conditions.desktop ? 'scaleX' : 'scaleY';
        gsap.fromTo(
          conditions.desktop ? '[data-line="x"]' : '[data-line="y"]',
          { [axis]: 0 },
          {
            [axis]: 1,
            ease: 'none',
            scrollTrigger: { trigger: '[data-steps]', start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
          },
        );
        gsap.fromTo(
          '[data-step]',
          { rotateX: -75, y: 70, opacity: 0, transformPerspective: 900, transformOrigin: 'top center' },
          {
            rotateX: 0,
            y: 0,
            opacity: 1,
            stagger: 0.18,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: '[data-steps]', start: 'top 78%' },
          },
        );
        gsap.fromTo(
          '[data-node]',
          { scale: 0 },
          {
            scale: 1,
            stagger: 0.18,
            duration: 0.6,
            ease: 'back.out(2.5)',
            scrollTrigger: { trigger: '[data-steps]', start: 'top 70%' },
          },
        );
      },
      root,
    );
    return () => mm.revert();
  }, []);

  return (
    <section id="process" ref={root} className="bg-brushed-dark relative overflow-hidden py-20 text-white sm:py-28">
      <div className="container-page">
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow={t('How we work')}
          title={t('From drawing to a working kitchen')}
          highlight={t('working kitchen')}
          intro={t('One team takes your project through every stage, so nothing is lost between the designer, the workshop and the site.')}
        />

        <ol data-steps className="relative mt-16 grid gap-8 ps-10 lg:grid-cols-4 lg:gap-6 lg:ps-0 lg:pt-14">
          <span aria-hidden="true" className="absolute bottom-0 start-[15px] top-0 w-px bg-white/10 lg:hidden" />
          <span
            aria-hidden="true"
            data-line="y"
            className="absolute bottom-0 start-[15px] top-0 w-px origin-top bg-gradient-to-b from-gold-light via-brand-steel to-gold-deep lg:hidden"
          />
          <span aria-hidden="true" className="absolute left-0 right-0 top-[15px] hidden h-px bg-white/10 lg:block" />
          <span
            aria-hidden="true"
            data-line="x"
            className="absolute left-0 right-0 top-[15px] hidden h-px origin-left rtl:origin-right bg-gradient-to-r from-gold-light via-brand-steel to-gold-deep lg:block"
          />

          {processSteps.map((step, index) => (
            <li key={step.title} className="relative [perspective:1000px]">
              <span
                data-node
                aria-hidden="true"
                className="absolute -start-10 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-gold/70 bg-navy font-display text-xs font-bold text-gold-light shadow-glow lg:-top-14 lg:start-0"
              >
                {index + 1}
              </span>
              {/* GSAP animates this wrapper; the hover lift lives on the article so their transforms never collide. */}
              <div data-step className="h-full">
                <article className="border-metal-dark group h-full rounded-3xl p-6 shadow-deep transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-glow">
                  <div className="flex items-start justify-between">
                    <span className="icon-gold h-12 w-12 transition-transform duration-500 group-hover:scale-110">
                      <Icon name={step.icon} />
                    </span>
                    <span aria-hidden="true" className="text-gold animate-shimmer font-luxe text-5xl font-bold">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-wide">{t(step.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-steel">{t(step.text)}</p>
                </article>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
