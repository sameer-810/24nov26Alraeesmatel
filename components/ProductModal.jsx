'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Phone, Send, X } from 'lucide-react';
import { company, phoneHref } from '@/data/site';
import { lockScroll, scrollToHash } from '@/lib/scroll';
import { PRODUCT_EVENT } from './ContactForm';
import ProductGallery from './ProductGallery';

// Dialog with the full photo set of one product and quote actions.
export default function ProductModal({ product, onClose }) {
  const closeButton = useRef(null);

  useEffect(() => {
    if (!product) return undefined;
    lockScroll(true);
    const previouslyFocused = document.activeElement;
    closeButton.current?.focus();
    const onKey = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus({ preventScroll: true });
    };
  }, [product, onClose]);

  // Close the dialog, preselect this product in the contact form and scroll to it.
  const requestQuote = () => {
    const slug = product.slug;
    onClose();
    window.dispatchEvent(new CustomEvent(PRODUCT_EVENT, { detail: slug }));
    setTimeout(() => scrollToHash('#contact'), 80);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
          className="fixed inset-0 z-[60] flex items-end justify-center overflow-y-auto bg-brand-dark/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            initial={{ opacity: 0, y: 60, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(event) => event.stopPropagation()}
            className="relative grid w-full max-w-4xl gap-6 rounded-t-3xl bg-white p-5 shadow-deep sm:rounded-3xl sm:p-8 md:grid-cols-[1.1fr_1fr]"
          >
            <button
              ref={closeButton}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-brand-dark transition-colors hover:bg-brand-red hover:text-white"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>

            <ProductGallery key={product.slug} product={product} />

            <div className="flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">{product.category}</p>
              <h3 id="product-modal-title" className="mt-2 pr-10 text-2xl font-bold text-brand-deep sm:text-3xl">
                {product.name}
              </h3>
              <p className="mt-4 leading-relaxed text-neutral-600">{product.description}</p>
              <p className="mt-4 text-sm text-neutral-500">
                Made to your size in stainless steel. Send us your measurements or drawings for a quotation.
              </p>
              <Link
                href={`/products/${product.slug}`}
                className="mt-4 inline-flex items-center gap-1 font-display text-sm font-semibold text-brand-blue hover:text-brand-deep"
              >
                Open product page <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <button
                  type="button"
                  onClick={requestQuote}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-red px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-brand-deep"
                >
                  <Send aria-hidden="true" className="h-4 w-4" /> Request a Quote
                </button>
                <a
                  href={phoneHref(company.phones[1])}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-deep/20 px-5 py-3 font-display text-sm font-semibold text-brand-deep transition-colors hover:border-brand-deep"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" /> {company.phones[1]}
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
