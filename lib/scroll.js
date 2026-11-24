// Shared handle on the Lenis smooth-scroll instance, so modals and menus can lock scrolling.

let lenis = null;
let locks = 0;

export function registerLenis(instance) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

export function lockScroll(locked) {
  locks = Math.max(0, locks + (locked ? 1 : -1));
  const isLocked = locks > 0;
  document.documentElement.style.overflow = isLocked ? 'hidden' : '';
  if (!lenis) return;
  if (isLocked) lenis.stop();
  else lenis.start();
}

export function scrollToHash(hash) {
  const target = document.querySelector(hash);
  if (!target) return false;
  if (lenis) lenis.scrollTo(target, { offset: -80 });
  else target.scrollIntoView({ behavior: 'smooth' });
  return true;
}
