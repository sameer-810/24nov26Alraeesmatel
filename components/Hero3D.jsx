'use client';

import { Component, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { heroBadges, heroEyebrow, stats } from '@/data/content';
import { company, images } from '@/data/site';
import { useI18n } from './LanguageProvider';
import Counter from './ui/Counter';
import MagneticButton from './ui/MagneticButton';
import Icon from './ui/Icon';
import Sparks from './Sparks';

function SceneGlow() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
      <div className="h-2/3 w-2/3 animate-pulse rounded-full bg-brand-blue/25 blur-3xl" />
    </div>
  );
}

gsap.registerPlugin(ScrollTrigger);

const KitchenScene = dynamic(() => import('./three/KitchenScene'), { ssr: false, loading: SceneGlow });

// If WebGL is unavailable, show the brochure kitchen photo instead of the 3D scene.
class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="relative mx-auto mt-10 aspect-[991/607] w-full overflow-hidden rounded-3xl shadow-deep">
          <Image src={images.hero} alt={this.props.alt} fill priority sizes="50vw" className="object-cover" />
        </div>
      );
    }
    return this.props.children;
  }
}

const HEADLINE = [
  { word: 'Perfection', className: 'text-luxe' },
  { word: 'To', className: 'text-metal' },
  { word: 'Durability', className: 'text-gold' },
];
const EASE = [0.22, 1, 0.36, 1];

export default function Hero3D() {
  const { lang, t } = useI18n();
  const section = useRef(null);
  // Scroll progress through the pinned hero (0..1), read by the 3D scene each frame.
  const pinScroll = useRef({ progress: 0 });

  // Pin the hero for one viewport of scrolling so the kitchen's exploded view plays in place.
  // A hero taller than the viewport (mobile) pins once its bottom is reached, keeping the scene visible.
  useEffect(() => {
    const element = section.current;
    if (!element) return undefined;
    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: element,
        start: () => (element.offsetHeight > window.innerHeight ? 'bottom bottom' : 'top top'),
        end: () => `+=${window.innerHeight}`,
        pin: true,
        refreshPriority: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          pinScroll.current.progress = self.progress;
        },
      });
    });
    return () => context.revert();
  }, []);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={section}
      className="bg-brushed-dark relative isolate flex min-h-[100svh] items-center overflow-hidden pb-10 pt-28 text-white"
    >
      <Sparks rtl={lang === 'ar'} className="absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy to-transparent" />

      <div className="container-page">
      <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-4">
        <motion.div style={reduceMotion ? undefined : { y: textY, opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold/10 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.3em] text-gold-light shadow-[0_0_24px_-6px_rgba(212,175,55,0.6)] backdrop-blur"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-gold shadow-[0_0_10px_2px_rgba(212,175,55,0.8)]" />
            {t(heroEyebrow)}
          </motion.p>

          <h1 className="mt-6 font-luxe text-5xl font-bold uppercase leading-[1] tracking-wide rtl:leading-[1.4] sm:text-6xl xl:text-7xl">
            <span className="sr-only">{HEADLINE.map((item) => t(item.word)).join(' ')}</span>
            <span aria-hidden="true" className="flex flex-wrap gap-x-4">
              {HEADLINE.map(({ word, className }, index) => (
                <span key={word} className="overflow-hidden pb-2">
                  <motion.span
                    initial={{ y: '110%', rotate: 4 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ duration: 1.1, delay: 0.15 + index * 0.18, ease: EASE }}
                    className={`inline-block animate-shimmer ${className}`}
                  >
                    {t(word)}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>
          <p className="sr-only">{company.name}</p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-brand-steel sm:text-xl"
          >
            {t('Custom Stainless Steel Commercial Kitchens – Designed, Fabricated & Installed in Dubai')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <MagneticButton href="#products" variant="gold">
              {t('Explore Products')} <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
            </MagneticButton>
            <MagneticButton href={`tel:${company.phones[1].replace(/\s/g, '')}`} variant="glass">
              <Phone aria-hidden="true" className="h-4 w-4" /> {t('Get a Free Quote')}
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          style={reduceMotion ? undefined : { y: sceneY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          className="relative h-[360px] sm:h-[460px] lg:h-[620px]"
        >
          <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-brand-blue/20 blur-3xl" />
          <div aria-hidden="true" className="absolute inset-[30%] rounded-full bg-gold/10 blur-3xl" />
          <SceneBoundary alt={t('Stainless steel commercial kitchen by AL RAEES')}>
            <KitchenScene animate={!reduceMotion} scroll={pinScroll} />
          </SceneBoundary>

          {heroBadges.map((badge, index) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              animate={reduceMotion ? { opacity: 1, x: 0 } : { opacity: 1, x: 0, y: [0, -10, 0] }}
              transition={{
                opacity: { delay: 1.2 + index * 0.2, duration: 0.6 },
                x: { delay: 1.2 + index * 0.2, duration: 0.6 },
                y: { delay: 1.8, duration: 4 + index, repeat: Infinity, ease: 'easeInOut' },
              }}
              className={`glass absolute flex items-center gap-3 rounded-2xl px-4 py-3 shadow-deep ${
                index === 0 ? 'left-0 top-[8%] sm:left-2' : 'bottom-[10%] right-0 sm:right-2'
              }`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-sheen text-navy">
                <Icon name={badge.icon} className="h-5 w-5" />
              </span>
              <span className="font-display text-sm font-semibold">{t(badge.label)}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.dl
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.3, ease: EASE }}
        className="glass mt-8 grid grid-cols-2 divide-white/10 overflow-hidden rounded-2xl shadow-deep sm:grid-cols-4 sm:divide-x"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse px-4 py-4 text-center sm:py-5">
            <dt className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-brand-steel">{t(stat.label)}</dt>
            <dd className="text-gold font-luxe text-2xl font-bold sm:text-3xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </dd>
          </div>
        ))}
      </motion.dl>
      </div>
    </section>
  );
}
