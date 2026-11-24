'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { registerLenis, scrollToHash } from '@/lib/scroll';

gsap.registerPlugin(ScrollTrigger);

// Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync.
// Same-page anchor links ("#about" or "/#about") scroll smoothly with a navbar offset.
export default function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis = null;
    let tick = null;

    if (!reduceMotion) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      registerLenis(lenis);
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const link = event.target.closest('a[href*="#"]');
      if (!link) return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      if (scrollToHash(url.hash)) {
        event.preventDefault();
        window.history.pushState(null, '', url.hash);
      }
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      if (tick) gsap.ticker.remove(tick);
      if (lenis) lenis.destroy();
      registerLenis(null);
    };
  }, []);

  return null;
}
