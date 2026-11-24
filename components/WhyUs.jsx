'use client';

import { motion } from 'framer-motion';
import { whyUs } from '@/data/content';
import Icon from './ui/Icon';
import SectionHeading from './ui/SectionHeading';
import TiltCard from './ui/TiltCard';

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-brushed-dark relative overflow-hidden py-20 text-white sm:py-28">
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      <div className="container-page">
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow="Why AL RAEES"
          title="Built to last, made to fit"
          intro="Six reasons hotels, restaurants and contractors across the UAE bring their stainless steel work to us."
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((item, index) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard max={12} className="h-full rounded-3xl">
                <article className="border-metal-dark relative h-full overflow-hidden rounded-3xl p-7 shadow-deep transition-shadow duration-500 group-hover:shadow-glow">
                  <span
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-blue/30 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-white/20 to-white/5 ring-1 ring-white/25 [transform:translateZ(40px)] transition-colors duration-300 group-hover:from-brand-red group-hover:to-brand-red">
                    <Icon name={item.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="relative mt-6 text-xl font-semibold [transform:translateZ(30px)]">{item.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-brand-steel">{item.text}</p>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-brand-blue to-brand-red transition-all duration-500 group-hover:w-full"
                  />
                </article>
              </TiltCard>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
