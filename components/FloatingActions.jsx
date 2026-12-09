'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { whatsappHref } from '@/data/site';
import { scrollToHash } from '@/lib/scroll';
import { useI18n } from './LanguageProvider';

// WhatsApp shortcut (always) and back-to-top (after scrolling one screen).
export default function FloatingActions() {
  const { t } = useI18n();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toTop = () => {
    if (!scrollToHash('#main')) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={toTop}
            aria-label={t('Back to top')}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="glass flex h-11 w-11 items-center justify-center rounded-full bg-navy/80 text-gold-light shadow-deep ring-1 ring-gold/40 transition-colors hover:bg-gold hover:text-navy"
          >
            <ArrowUp aria-hidden="true" className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Chat with us on WhatsApp')}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_12px_30px_-8px_rgba(16,185,129,0.8)] ring-2 ring-gold transition-transform hover:scale-105"
      >
        <span aria-hidden="true" className="absolute -inset-1 animate-gold-ring rounded-full border-2 border-gold motion-reduce:hidden" />
        <MessageCircle aria-hidden="true" className="relative h-7 w-7" />
      </a>
    </div>
  );
}
