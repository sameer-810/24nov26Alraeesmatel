'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';

const VARIANTS = {
  red: 'bg-brand-red text-white shadow-[0_12px_30px_-10px_rgba(210,31,38,0.8)] hover:shadow-[0_16px_40px_-8px_rgba(210,31,38,0.95)]',
  steel:
    'border-metal-dark text-white shadow-[0_12px_30px_-12px_rgba(0,114,188,0.7)] hover:shadow-[0_16px_40px_-8px_rgba(0,114,188,0.9)]',
  blue: 'bg-brand-blue text-white shadow-[0_12px_30px_-10px_rgba(0,114,188,0.8)] hover:bg-brand-deep',
};

// A link or button that is pulled toward the mouse pointer and springs back on leave.
export default function MagneticButton({
  href,
  children,
  variant = 'red',
  className = '',
  strength = 0.3,
  type = 'button',
  ...rest
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 14, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 14, mass: 0.4 });

  const onPointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const classes = `relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold transition-shadow duration-300 ${VARIANTS[variant]} ${className}`;
  const shared = { ref, onPointerMove, onPointerLeave: reset, style: { x, y }, className: classes, ...rest };

  if (href) {
    return (
      <motion.a href={href} {...shared}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button type={type} {...shared}>
      {children}
    </motion.button>
  );
}
