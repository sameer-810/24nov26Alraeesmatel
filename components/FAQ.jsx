'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { faqs } from '@/data/content';
import { company } from '@/data/site';
import { useI18n } from './LanguageProvider';
import SectionHeading from './ui/SectionHeading';

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

function Item({ item, open, onToggle }) {
  const id = useId();
  const { t } = useI18n();
  return (
    <li className={`rounded-2xl transition-colors duration-300 ${open ? 'border-metal shadow-card ring-1 ring-gold/50' : 'bg-white/70 ring-1 ring-white/60 hover:ring-gold/40'}`}>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-start font-display text-base font-semibold tracking-wide text-navy sm:px-6 sm:text-lg"
        >
          {t(item.q)}
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25 }}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
              open ? 'bg-gold-sheen text-navy shadow-glow' : 'bg-slate-100 text-navy'
            }`}
          >
            <Plus aria-hidden="true" className="h-4 w-4" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-6 leading-relaxed text-slate-600 sm:px-6">{t(item.a)}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function FAQ() {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-brushed relative py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow={t('FAQ')}
            title={t('Questions we are often asked')}
            highlight={t('often asked')}
            intro={t("Can't find your answer? Call or email us and we will reply the same day.")}
          />
          <div className="mt-6 flex flex-col gap-1 text-sm font-medium text-navy">
            <a href={`tel:${company.phones[0].replace(/\s/g, '')}`} className="hover:text-gold-deep">
              <span dir="ltr">{company.phones[0]}</span>
            </a>
            <a href={`mailto:${company.emails[1]}`} className="hover:text-gold-deep">
              {company.emails[1]}
            </a>
          </div>
        </div>

        <ul className="space-y-3">
          {faqs.map((item, index) => (
            <Item
              key={item.q}
              item={item}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </ul>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </section>
  );
}
