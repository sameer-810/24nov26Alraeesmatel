'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { getProductBySlug } from '@/data/products';
import { useI18n } from '../LanguageProvider';
import { CookingRange, ExhaustHood, WashingSink, WorkTable, useBrushedTexture } from './parts';
import CommercialKitchen, { ASSEMBLY_END } from './CommercialKitchen';

// The complete commercial kitchen, then four catalogue products, shown in turn.
// `scale` sizes each one to fill the same frame, `y` sets its floor height and `front` is the
// rotation it starts from and returns to (defaults to START_ANGLE); `name` is the English label (translated at render).
const productName = (slug) => getProductBySlug(slug).name;
const KITCHEN = 0;
const SHOWCASE = [
  { key: 'kitchen', name: 'Complete commercial kitchen', scale: 0.56, y: -1.15, front: 0.45 },
  { key: 'table', name: productName('tables-over-shelf-base-cabinet'), Model: WorkTable, scale: 1.05 },
  { key: 'range', name: productName('cooking-range'), Model: CookingRange, scale: 1.35 },
  { key: 'sinks', name: productName('washing-sinks'), Model: WashingSink, scale: 1.2 },
  { key: 'hood', name: productName('exhaust-hood'), Model: ExhaustHood, scale: 1.35 },
];
const TURN = Math.PI * 2;
const SPIN = 0.55; // rad/s: one full turn in about 11 s
const SWAP_ANGLE = SPIN * 0.45; // shrink over the last 0.45 s of a turn, grow over the first 0.45 s
const START_ANGLE = -0.55;
const EXPLODE_END = 0.5; // the exploded view is complete halfway through the pinned scroll
const smoothstep = (t) => t * t * (3 - 2 * t);
const clamp01 = (t) => Math.min(1, Math.max(0, t));

// Loop: the kitchen assembles piece by piece, turns once, then each product turns once.
// Scrolling the pinned hero brings the kitchen back (assembled), eases it to the front view
// and drives its exploded view from scroll progress; scrolling back up reassembles it and
// resumes the loop. All models stay mounted (inactive ones at near-zero scale) so shaders
// are compiled up front and a swap never waits on loading or compilation.
function Showcase({ animate, scroll, onChange }) {
  const map = useBrushedTexture();
  const tilt = useRef(null);
  const spinners = useRef([]);
  const kitchen = useRef({ assembly: animate ? 0 : ASSEMBLY_END, explode: 0 });
  const loop = useRef({ index: KITCHEN, angle: 0, leave: 1, scale: 0 });

  const show = (index) => {
    const current = loop.current;
    current.index = index;
    current.angle = 0;
    current.leave = 1;
    if (index === KITCHEN) kitchen.current.assembly = 0;
    onChange(index);
  };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    const current = loop.current;
    const progress = scroll?.current.progress ?? 0;
    const engaged = progress > 0.002;
    let target = 1;

    if (!animate) {
      kitchen.current.assembly = ASSEMBLY_END;
    } else if (current.index !== KITCHEN) {
      if (engaged) {
        // Scrolling started on another product: shrink it away, then show the assembled kitchen.
        current.leave -= dt / 0.35;
        if (current.leave <= 0) {
          show(KITCHEN);
          kitchen.current.assembly = ASSEMBLY_END;
          current.scale = 0;
        }
      } else {
        current.leave = Math.min(1, current.leave + dt / 0.35);
        current.angle += dt * SPIN;
        if (current.angle >= TURN) show((current.index + 1) % SHOWCASE.length);
      }
      target = smoothstep(Math.min(1, current.angle / SWAP_ANGLE, (TURN - current.angle) / SWAP_ANGLE)) * clamp01(current.leave);
    } else {
      const kit = kitchen.current;
      kit.assembly += dt * (engaged ? 6 : 1);
      if (engaged) {
        // Stop rotating smoothly at the nearest front view.
        const front = current.angle > TURN / 2 ? TURN : 0;
        current.angle += (front - current.angle) * Math.min(1, dt * 3);
        if (front === TURN && current.angle > TURN - 0.002) current.angle -= TURN;
      } else if (kit.assembly >= ASSEMBLY_END) {
        current.angle += dt * SPIN;
        if (current.angle >= TURN) show(KITCHEN + 1);
      }
      if (current.index === KITCHEN && !engaged) target = smoothstep(Math.min(1, (TURN - current.angle) / SWAP_ANGLE));
    }

    kitchen.current.explode = clamp01(progress / EXPLODE_END);
    // Pull the kitchen back a little as it explodes so every piece stays in frame.
    const zoom = current.index === KITCHEN ? 1 - 0.36 * smoothstep(kitchen.current.explode) : 1;
    // Ease the displayed scale so swaps and scroll interruptions never pop.
    current.scale += (target - current.scale) * Math.min(1, dt * 12);
    spinners.current.forEach((group, index) => {
      if (!group) return;
      const active = index === current.index;
      group.scale.setScalar(active ? Math.max(current.scale * zoom, 1e-4) : 1e-4);
      if (active) group.rotation.y = (SHOWCASE[index].front ?? START_ANGLE) + current.angle;
    });
    if (tilt.current) {
      const targetTilt = animate && !engaged ? state.pointer.y * 0.08 : 0;
      tilt.current.rotation.x = THREE.MathUtils.lerp(tilt.current.rotation.x, targetTilt, 0.05);
    }
  });

  return (
    <group ref={tilt}>
      {SHOWCASE.map(({ key, Model, scale, y = -1.25 }, index) => (
        <group key={key} ref={(node) => (spinners.current[index] = node)} scale={1e-4}>
          <group position-y={y} scale={scale}>
            {index === KITCHEN ? <CommercialKitchen map={map} state={kitchen} /> : <Model map={map} />}
          </group>
        </group>
      ))}
    </group>
  );
}

// Lightformers give the steel real reflections without downloading an HDR file.
function StudioLighting() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={4} position={[0, 5, -4]} scale={[10, 3, 1]} />
      <Lightformer form="rect" intensity={3} color="#1A6BFF" position={[-5, 1.5, 0]} rotation-y={Math.PI / 2} scale={[10, 2.5, 1]} />
      <Lightformer form="rect" intensity={1.4} color="#E8C766" position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[10, 2, 1]} />
      <Lightformer form="rect" intensity={2.5} position={[4, 3, 3]} rotation-y={-Math.PI / 4} scale={[6, 3, 1]} />
      <Lightformer form="ring" intensity={2.5} position={[0, 2.5, 5]} scale={3.5} />
      <Lightformer form="rect" intensity={1.5} position={[0, -4, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
    </Environment>
  );
}

// `scroll.current.progress` (0..1) is the pinned-hero scroll progress, written by Hero3D.
export default function KitchenScene({ animate = true, scroll }) {
  const { t } = useI18n();
  const wrapper = useRef(null);
  const [visible, setVisible] = useState(true);
  const [active, setActive] = useState(KITCHEN);

  // Stop rendering when the hero is scrolled out of view.
  useEffect(() => {
    if (!wrapper.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    observer.observe(wrapper.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapper} className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [3.4, 2.1, 4.6], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={visible ? 'always' : 'never'}
        aria-label={t('3D model of {name}', { name: t(SHOWCASE[active].name) })}
        role="img"
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 6, 4]} intensity={1.4} />
        <StudioLighting />
        <Float speed={animate ? 1.4 : 0} rotationIntensity={0.15} floatIntensity={animate ? 0.5 : 0}>
          <Showcase animate={animate} scroll={scroll} onChange={setActive} />
        </Float>
        <ContactShadows position={[0, -1.3, 0]} opacity={0.6} scale={9} blur={2.6} far={3} color="#020617" />
      </Canvas>
    </div>
  );
}
