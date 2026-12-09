'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { machines } from '@/data/site';
import { useI18n } from './LanguageProvider';
import SectionHeading from './ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

function Hex({ machine, style }) {
  const { t } = useI18n();
  return (
    <li data-hex style={style}>
      <div className="group relative [filter:drop-shadow(0_18px_22px_rgba(2,6,23,0.45))] transition-[transform,filter] duration-300 hover:-translate-y-2 hover:[filter:drop-shadow(0_0_26px_rgba(212,175,55,0.75))]">
        <div className="hex aspect-[1/1.1547] w-full bg-[linear-gradient(135deg,#F5D67B,#C9A227_30%,#F8FAFC_50%,#94A3B8_75%,#D4AF37)] p-[3px]">
          <div className="hex flex h-full w-full flex-col items-center justify-center bg-white px-[17%] text-center">
            <div className="relative h-[44%] w-full transition-transform duration-500 group-hover:scale-110">
              <Image src={machine.image} alt="" fill sizes="200px" className="object-contain" />
            </div>
            <h3 className="mt-2 font-display text-[11px] font-semibold leading-tight text-navy sm:text-sm">
              {t(machine.name)}
            </h3>
          </div>
        </div>
      </div>
    </li>
  );
}

// Honeycomb of the workshop machines. Desktop rows of 4 + 3 interlock; mobile is a 2-column grid.
export default function Machinery() {
  const { t } = useI18n();
  const root = useRef(null);
  const rows = [machines.slice(0, 4), machines.slice(4)];

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.fromTo(
          '[data-hex]',
          { scale: 0.4, rotate: -30, opacity: 0 },
          {
            scale: 1,
            rotate: 0,
            opacity: 1,
            duration: 0.8,
            stagger: { each: 0.08, from: 'center' },
            ease: 'back.out(1.6)',
            scrollTrigger: { trigger: '[data-honeycomb]', start: 'top 80%' },
          },
        );
      },
      root,
    );
    return () => mm.revert();
  }, []);

  return (
    <section
      id="machinery"
      ref={root}
      className="relative overflow-hidden bg-gradient-to-b from-navy via-navy-midnight to-navy py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="hex absolute -left-24 top-10 h-72 w-64 bg-gold/[0.06]"
      />
      <div aria-hidden="true" className="hex absolute -right-16 bottom-0 h-96 w-80 bg-gold/[0.06]" />

      <div className="container-page relative">
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow={t('Our machinery')}
          title={t('An in-house factory with modern equipment')}
          highlight={t('in-house factory')}
          intro={t('Laser cutting, shearing, bending, rolling and welding all happen in our own workshop, so quality and timing stay in our hands.')}
        />

        <div data-honeycomb className="mt-14">
          <ul className="mx-auto grid max-w-md grid-cols-2 gap-4 md:hidden [&>li:last-child:nth-child(odd)]:col-span-2 [&>li:last-child:nth-child(odd)]:mx-auto [&>li:last-child:nth-child(odd)]:w-[calc(50%-0.5rem)]">
            {machines.map((machine) => (
              <Hex key={machine.name} machine={machine} />
            ))}
          </ul>

          <div className="hidden flex-col items-center [--hex-g:0.9rem] [--hex-w:10.5rem] md:flex lg:[--hex-w:13rem]">
            {rows.map((row, rowIndex) => (
              <ul
                key={row[0].name}
                className="flex gap-[var(--hex-g)]"
                style={
                  rowIndex > 0
                    ? { marginTop: 'calc((var(--hex-w) + var(--hex-g)) * 0.866 - var(--hex-w) * 1.1547)' }
                    : undefined
                }
              >
                {row.map((machine) => (
                  <Hex key={machine.name} machine={machine} style={{ width: 'var(--hex-w)' }} />
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
