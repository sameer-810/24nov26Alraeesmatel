'use client';

import { useEffect, useRef } from 'react';

const GRAVITY = 900; // px / s^2
const MAX_SPARKS = 420;

// Welding-spark particles on a 2D canvas: bursts from an emitter plus slow drifting embers.
// `rtl` mirrors the desktop emitter so it stays under the 3D scene in the Arabic layout.
export default function Sparks({ className = '', rtl = false }) {
  const canvasRef = useRef(null);
  const rtlRef = useRef(rtl);
  rtlRef.current = rtl;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = canvas.getContext('2d');
    const sparks = [];
    const embers = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let last = 0;
    let nextBurst = 0;
    let running = false;
    let onScreen = true;

    const emitter = () =>
      width >= 1024 ? { x: width * (rtlRef.current ? 0.26 : 0.74), y: height * 0.7 } : { x: width * 0.5, y: height * 0.86 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      embers.length = 0;
      const count = Math.round(Math.min(60, width / 22));
      for (let i = 0; i < count; i += 1) {
        embers.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.6 + Math.random() * 1.6,
          vy: 8 + Math.random() * 22,
          drift: Math.random() * Math.PI * 2,
          a: 0.15 + Math.random() * 0.45,
        });
      }
    };

    const burst = () => {
      const { x, y } = emitter();
      const count = 10 + Math.floor(Math.random() * 18);
      for (let i = 0; i < count && sparks.length < MAX_SPARKS; i += 1) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.3;
        const speed = 220 + Math.random() * 520;
        sparks.push({
          x: x + (Math.random() - 0.5) * 30,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          ttl: 0.5 + Math.random() * 0.9,
        });
      }
    };

    const draw = (time) => {
      if (!running) return;
      const dt = Math.min((time - last) / 1000 || 0.016, 0.05);
      last = time;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      if (time > nextBurst) {
        burst();
        nextBurst = time + 90 + Math.random() * 420;
      }

      const { x: ex, y: ey } = emitter();
      const glow = ctx.createRadialGradient(ex, ey, 0, ex, ey, 70);
      glow.addColorStop(0, `rgba(245, 214, 123, ${0.22 + Math.random() * 0.18})`);
      glow.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(ex - 70, ey - 70, 140, 140);

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.ttl || s.y > height + 20) {
          sparks.splice(i, 1);
          continue;
        }
        s.px = s.x;
        s.py = s.y;
        s.vy += GRAVITY * dt;
        s.vx *= 0.995;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const fade = 1 - s.life / s.ttl;
        ctx.strokeStyle = `rgba(${Math.round(212 + 43 * fade)}, ${Math.round(175 + 60 * fade)}, ${Math.round(55 + 120 * fade)}, ${fade})`;
        ctx.lineWidth = 1.4 * fade + 0.3;
        ctx.beginPath();
        ctx.moveTo(s.px - s.vx * dt * 1.5, s.py - s.vy * dt * 1.5);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }

      for (const e of embers) {
        e.y -= e.vy * dt;
        e.drift += dt;
        e.x += Math.sin(e.drift) * 0.25;
        if (e.y < -10) {
          e.y = height + 10;
          e.x = Math.random() * width;
        }
        ctx.fillStyle = `rgba(232, 199, 102, ${e.a})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running || !onScreen || document.hidden) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    visibility.observe(canvas);
    const onVisibilityChange = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibilityChange);
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none h-full w-full ${className}`} />;
}
