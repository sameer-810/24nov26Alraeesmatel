'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Phone, X } from 'lucide-react';
import { company, navLinks } from '@/data/site';
import { lockScroll } from '@/lib/scroll';
import LanguageSwitcher from './LanguageSwitcher';
import { useI18n } from './LanguageProvider';
import MagneticButton from './ui/MagneticButton';

const BROCHURE_FILE = 'AL-RAEES-Metal-Brochure.pdf';

export default function Navbar() {
  const { lang, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const phoneHref = `tel:${company.phones[0].replace(/\s/g, '')}`;

  // Underline the link of the section currently in the middle of the screen.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.split('#')[1]))
      .filter(Boolean);
    if (sections.length === 0) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(`/#${hit.target.id}`);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    lockScroll(true);
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 rounded-2xl border px-3 transition-all duration-500 sm:px-5 ${
          scrolled || open
            ? 'border-gold/25 bg-navy-midnight/80 shadow-deep backdrop-blur-xl'
            : 'border-white/10 bg-navy/40 backdrop-blur-md'
        }`}
      >
        <Link
          href="/"
          aria-label={t('{name} home', { name: company.name })}
          className="shrink-0 rounded-xl bg-white px-2.5 py-1.5 ring-1 ring-gold/70 shadow-[0_0_18px_-4px_rgba(212,175,55,0.6)]"
        >
          <Image src={company.logo} alt={company.name} width={872} height={169} priority className="h-7 w-auto sm:h-8" />
        </Link>

        <nav aria-label={t('Main')} className="hidden lg:block">
          <ul className="flex items-center gap-1 font-display text-sm font-medium text-white/80 lg:gap-0 xl:gap-1">
            {navLinks.map((link) => {
              const current = active === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? 'location' : undefined}
                    className={`group relative whitespace-nowrap rounded-full px-3.5 py-2 tracking-wide lg:px-2 xl:px-3.5 transition-colors hover:text-gold-light ${
                      current ? 'text-gold-light' : ''
                    }`}
                  >
                    {t(link.label)}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3.5 bottom-1 h-0.5 origin-left rtl:origin-right lg:inset-x-2 xl:inset-x-3.5 rounded-full bg-gold-sheen transition-transform duration-300 group-hover:scale-x-100 ${
                        current ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher compact className="xl:hidden" />
          <LanguageSwitcher className="hidden xl:inline-flex" />
          <a
            href={company.brochure}
            download={BROCHURE_FILE}
            type="application/pdf"
            aria-label={t('Download brochure (PDF)')}
            title={t('Download brochure (PDF)')}
            className="btn-glass hidden px-3 py-2.5 sm:inline-flex min-[1360px]:px-4"
          >
            <Download aria-hidden="true" className="h-4 w-4 text-gold-light" />
            <span className="hidden min-[1360px]:inline">{t('Brochure')}</span>
          </a>
          <MagneticButton href={phoneHref} variant="gold" className="px-4 py-2.5" aria-label={t('Call {phone}', { phone: company.phones[0] })}>
            <Phone aria-hidden="true" className="h-4 w-4" />
            <span className="hidden sm:inline lg:hidden xl:inline">{t('Call Us')}</span>
          </MagneticButton>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('Close menu') : t('Open menu')}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t('Mobile')}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl border border-gold/25 bg-navy/95 p-3 shadow-deep backdrop-blur-xl lg:hidden"
          >
            <ul className="font-display text-base font-medium text-white">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: lang === 'ar' ? 16 : -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 transition-colors hover:bg-white/10 hover:text-gold-light"
                  >
                    {t(link.label)}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 pt-4">
              <LanguageSwitcher />
              <a href={company.brochure} download={BROCHURE_FILE} type="application/pdf" className="btn-gold px-4 py-2.5">
                <Download aria-hidden="true" className="h-4 w-4" /> {t('Download brochure (PDF)')}
              </a>
            </div>
            <div className="mt-2 grid gap-2 border-t border-white/10 px-4 pb-2 pt-4 text-sm text-brand-steel">
              {company.phones.map((phone) => (
                <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-gold-light">
                  <span dir="ltr">{phone}</span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
