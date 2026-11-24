'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';

const VARIANTS = { gold: 'btn-gold', glass: 'btn-glass' };

// A link or button that is pulled toward the mouse pointer and springs back on leave.
// The magnetic pull lives on the wrapper so it never fights the button's CSS hover lift.
export default function MagneticButton({
  href,
  children,
  variant = 'gold',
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

  const classes = `${VARIANTS[variant]} ${className}`;

  return (
    <motion.span ref={ref} onPointerMove={onPointerMove} onPointerLeave={reset} style={{ x, y }} className="inline-flex">
      {href ? (
        <a href={href} className={classes} {...rest}>
          {children}
        </a>
      ) : (
        <button type={type} className={classes} {...rest}>
          {children}
        </button>
      )}
    </motion.span>
  );
}
