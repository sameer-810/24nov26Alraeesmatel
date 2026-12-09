'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { stats } from '@/data/content';
import { about, images, industries } from '@/data/site';
import { useI18n } from './LanguageProvider';
import Counter from './ui/Counter';
import SectionHeading from './ui/SectionHeading';

export default function About() {
  const { t } = useI18n();
  const section = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const slow = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const fast = useTransform(scrollYProgress, [0, 1], [110, -110]);
  const parallax = (value) => (reduceMotion ? undefined : { y: value });

  return (
    <section id="about" ref={section} className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-xl pb-16 pr-6 sm:pb-24 sm:pr-16">
          <motion.div
            style={parallax(slow)}
            className="relative aspect-[991/607] overflow-hidden rounded-3xl border-4 border-white shadow-deep ring-1 ring-gold/40"
          >
            <Image
              src={images.about}
              alt={t('Laser cutting head cutting a stainless steel sheet')}
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </motion.div>
          <motion.div
            style={parallax(fast)}
            className="absolute bottom-0 right-0 w-[48%] overflow-hidden rounded-2xl border-4 border-white shadow-deep"
          >
            <div className="relative aspect-[358/289]">
              <Image src={images.factory[0]} alt={t('Sheet metal being cut on a shearing machine in the AL RAEES workshop')} fill sizes="25vw" className="object-cover" />
            </div>
          </motion.div>
          <motion.div
            style={parallax(fast)}
            className="absolute -left-2 bottom-6 w-[34%] overflow-hidden rounded-2xl border-4 border-white shadow-deep sm:-left-6"
          >
            <div className="relative aspect-[358/216]">
              <Image src={images.factory[1]} alt={t('Stainless steel sheet being folded on a press brake')} fill sizes="20vw" className="object-cover" />
            </div>
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute -right-2 -top-6 -z-10 h-40 w-40 rounded-full bg-gold/20 blur-2xl"
          />
        </div>

        <div>
          <SectionHeading
            eyebrow={t('About us')}
            title={t("Dubai's stainless steel workshop for kitchens and architecture")}
            highlight={t("Dubai's")}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 space-y-4 text-base leading-relaxed text-slate-700"
          >
            <p>{t(about[0])}</p>
            <p>{t(about[3])}</p>
          </motion.div>

          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-medium text-navy sm:grid-cols-4">
            {industries.map((industry) => (
              <li key={industry} className="flex items-center gap-2">
                <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-deep" />
                {t(industry)}
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col-reverse rounded-2xl bg-navy p-4 text-center shadow-card ring-1 ring-gold/30 transition-[box-shadow] duration-300 hover:shadow-glow"
              >
                <dt className="mt-1 text-xs font-medium uppercase tracking-wider text-brand-steel">{t(stat.label)}</dt>
                <dd className="text-gold font-luxe text-3xl font-bold sm:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
