'use client';

import { motion } from 'framer-motion';
import { galleryItems } from '@/data/content';
import BeforeAfter from './BeforeAfter';
import { useI18n } from './LanguageProvider';
import SectionHeading from './ui/SectionHeading';

export default function Gallery() {
  const { t } = useI18n();
  const [featured, ...rest] = galleryItems;

  return (
    <section id="gallery" className="relative overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow={t('Our work')}
          title={t('From blueprint to delivered')}
          highlight={t('delivered')}
          intro={t('Drag the handle across each project to switch between the blueprint view and the finished stainless steel work.')}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-4 lg:grid-rows-2">
          <motion.figure
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 lg:row-span-2"
          >
            <BeforeAfter
              src={featured.src}
              title={t(featured.title)}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[991/607] rounded-3xl border-4 border-white shadow-deep ring-1 ring-gold/40 lg:aspect-auto lg:h-full lg:min-h-[420px]"
            />
            <figcaption className="mt-3 font-display text-sm font-semibold tracking-wide text-navy">{t(featured.title)}</figcaption>
          </motion.figure>

          {rest.map((item, index) => (
            <motion.figure
              key={item.src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
            >
              <BeforeAfter
                src={item.src}
                title={t(item.title)}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[5/4] rounded-2xl border-4 border-white shadow-card ring-1 ring-gold/30 transition-shadow duration-500 hover:shadow-glow"
              />
              <figcaption className="mt-3 font-display text-sm font-semibold tracking-wide text-navy">{t(item.title)}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
