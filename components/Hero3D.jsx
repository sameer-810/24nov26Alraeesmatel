'use client';

import { Component, useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { heroBadges } from '@/data/content';
import { company, images } from '@/data/site';
import MagneticButton from './ui/MagneticButton';
import Icon from './ui/Icon';
import Sparks from './Sparks';

function SceneGlow() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
      <div className="h-2/3 w-2/3 animate-pulse rounded-full bg-brand-blue/30 blur-3xl" />
    </div>
  );
}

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
          <Image src={images.hero} alt="Stainless steel commercial kitchen by AL RAEES" fill priority sizes="50vw" className="object-cover" />
        </div>
      );
    }
    return this.props.children;
  }
}

const HEADLINE = ['Perfection', 'To', 'Durability'];
const EASE = [0.22, 1, 0.36, 1];

export default function Hero3D() {
  const section = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={section}
      className="bg-brushed-dark relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 text-white lg:pb-10"
    >
      <Sparks className="absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-brand-dark to-transparent" />

      <div className="container-page grid items-center gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-4">
        <motion.div style={reduceMotion ? undefined : { y: textY, opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-display text-xs font-medium uppercase tracking-[0.2em] text-brand-steel"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-red shadow-[0_0_10px_2px_rgba(210,31,38,0.8)]" />
            <span className="sm:hidden">{company.shortName} Metal &middot; Dubai</span>
            <span className="hidden sm:inline">{company.name}</span>
          </motion.p>

          <h1 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl xl:text-7xl">
            <span className="sr-only">{HEADLINE.join(' ')}</span>
            <span aria-hidden="true" className="flex flex-wrap gap-x-4">
              {HEADLINE.map((word, index) => (
                <span key={word} className="overflow-hidden pb-2">
                  <motion.span
                    initial={{ y: '110%', rotate: 4 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ duration: 0.9, delay: 0.15 + index * 0.16, ease: EASE }}
                    className={`inline-block animate-shine ${word === 'Durability' ? 'text-metal-blue' : 'text-metal'}`}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-brand-steel sm:text-xl"
          >
            Custom Stainless Steel Commercial Kitchens &ndash; Designed, Fabricated &amp; Installed in Dubai
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <MagneticButton href="#products" variant="red">
              Explore Products <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href={`tel:${company.phones[1].replace(/\s/g, '')}`} variant="steel">
              <Phone aria-hidden="true" className="h-4 w-4" /> Get a Free Quote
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
          <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-brand-blue/25 blur-3xl" />
          <SceneBoundary>
            <KitchenScene animate={!reduceMotion} />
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
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-red/90 text-white">
                <Icon name={badge.icon} className="h-5 w-5" />
              </span>
              <span className="font-display text-sm font-semibold">{badge.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border border-white/30 pt-2 lg:flex"
      >
        <motion.span
          aria-hidden="true"
          animate={reduceMotion ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="h-2 w-1 rounded-full bg-white"
        />
      </a>
    </section>
  );
}
