'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Images } from 'lucide-react';
import { categories, products } from '@/data/products';
import { useI18n } from './LanguageProvider';
import ProductModal from './ProductModal';
import SafeImage from './ui/SafeImage';
import SectionHeading from './ui/SectionHeading';
import TiltCard from './ui/TiltCard';

const ALL = 'All';
const EASE = [0.22, 1, 0.36, 1];

const listVariants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
};

export default function Products() {
  const { t } = useI18n();
  const [filter, setFilter] = useState(ALL);
  const [active, setActive] = useState(null);

  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c, products.filter((p) => p.category === c).length])),
    [],
  );
  const visible = useMemo(
    () => (filter === ALL ? products : products.filter((product) => product.category === filter)),
    [filter],
  );

  return (
    <section id="products" className="bg-brushed relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
      <div className="container-page relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t('Products')}
            title={t('{count} custom fabricated product ranges', { count: products.length })}
            highlight={t('custom fabricated')}
            intro={t('Every item is made to order in our Dubai workshop. Pick a category, then open a product to see all its photos.')}
          />
        </div>

        <div className="-mx-4 mt-10 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          <div role="group" aria-label={t('Filter products by category')} className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {[ALL, ...categories].map((category) => {
              const selected = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(category)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 font-display text-sm font-medium transition-colors ${
                    selected ? 'text-navy' : 'bg-white/80 text-navy ring-1 ring-slate-300 hover:ring-gold'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="product-filter"
                      className="absolute inset-0 rounded-full bg-gold-sheen shadow-glow"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    {t(category)}
                    <span className={`ms-1.5 text-xs ${selected ? 'text-navy/70' : 'text-slate-400'}`}>
                      {category === ALL ? products.length : counts[category]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.ul
          layout
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((product) => (
              <motion.li
                key={product.slug}
                layout
                variants={itemVariants}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              >
                <TiltCard max={8} className="h-full rounded-3xl">
                  <button
                    type="button"
                    onClick={() => setActive(product)}
                    aria-label={t('View {name}', { name: t(product.name) })}
                    className="border-metal relative flex h-full w-full flex-col overflow-hidden rounded-3xl text-start shadow-card transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-2 hover:shadow-glow"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-gold-sheen transition-transform duration-500 group-hover:scale-x-100"
                    />
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                      <SafeImage
                        src={product.image}
                        alt=""
                        fill
                        sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                        className="object-contain p-5 transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <span className="absolute start-3 top-3 rounded-full bg-gold-sheen px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy shadow-sm">
                        {t(product.category)}
                      </span>
                      <span className="absolute bottom-3 end-3 inline-flex items-center gap-1 rounded-full bg-navy/85 px-2.5 py-1 text-[11px] font-medium text-white">
                        <Images aria-hidden="true" className="h-3.5 w-3.5" />
                        {product.gallery.length}
                      </span>
                    </div>
                    <div className="flex flex-1 items-start justify-between gap-3 border-t border-slate-200 p-5 [transform:translateZ(30px)]">
                      <div>
                        <h3 className="font-display text-base font-semibold leading-snug tracking-wide text-navy">{t(product.name)}</h3>
                        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">{t(product.description)}</p>
                      </div>
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-navy transition-colors group-hover:bg-gold group-hover:text-navy">
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
                      </span>
                    </div>
                  </button>
                </TiltCard>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <ProductModal product={active} onClose={() => setActive(null)} />
    </section>
  );
}
