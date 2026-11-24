'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// Procedural brushed-steel texture: fine horizontal streaks on a light grey base.
function useBrushedTexture() {
  return useMemo(() => {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#c9cdd4';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 2600; i += 1) {
      const shade = 165 + Math.floor(Math.random() * 80);
      ctx.strokeStyle = `rgba(${shade},${shade},${shade + 6},${0.2 + Math.random() * 0.35})`;
      ctx.lineWidth = 0.3 + Math.random();
      const x = Math.random() * size;
      const y = Math.random() * size;
      ctx.beginPath();
      ctx.moveTo(x - 220, y);
      ctx.lineTo(x + 220, y);
      ctx.stroke();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 2);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  }, []);
}

function Steel({ map, roughness = 0.3, color = '#e6e9ee' }) {
  return <meshStandardMaterial map={map} color={color} metalness={0.95} roughness={roughness} envMapIntensity={1.3} />;
}

function Leg({ position, height = 0.86, map }) {
  return (
    <mesh position={position} castShadow>
      <cylinderGeometry args={[0.028, 0.028, height, 16]} />
      <Steel map={map} />
    </mesh>
  );
}

function Burner({ position }) {
  return (
    <group position={position}>
      <mesh rotation-x={-Math.PI / 2}>
        <torusGeometry args={[0.085, 0.016, 12, 32]} />
        <meshStandardMaterial color="#2b2f36" metalness={0.8} roughness={0.45} />
      </mesh>
      <mesh position-y={0.012}>
        <boxGeometry args={[0.26, 0.012, 0.022]} />
        <meshStandardMaterial color="#111" metalness={0.6} roughness={0.5} />
      </mesh>
      <mesh position-y={0.012} rotation-y={Math.PI / 2}>
        <boxGeometry args={[0.26, 0.012, 0.022]} />
        <meshStandardMaterial color="#111" metalness={0.6} roughness={0.5} />
      </mesh>
    </group>
  );
}

function KitchenModel({ animate }) {
  const group = useRef(null);
  const map = useBrushedTexture();

  useFrame((state, delta) => {
    if (!group.current) return;
    if (animate) group.current.rotation.y += delta * 0.22;
    const targetTilt = animate ? state.pointer.y * 0.08 : 0;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetTilt, 0.05);
  });

  const legX = [-1.45, -0.42, 0.42, 1.45];
  const burners = [
    [0.55, 0.945, -0.15],
    [1.05, 0.945, -0.15],
    [0.55, 0.945, 0.17],
    [1.05, 0.945, 0.17],
  ];

  return (
    <group ref={group} rotation-y={-0.55} position-y={-1.25} scale={0.92}>
      {/* Work table top and upstand */}
      <RoundedBox args={[3.05, 0.05, 0.82]} radius={0.012} position={[0, 0.9, 0]} castShadow receiveShadow>
        <Steel map={map} roughness={0.22} />
      </RoundedBox>
      <mesh position={[0, 0.985, -0.395]}>
        <boxGeometry args={[3.05, 0.12, 0.03]} />
        <Steel map={map} />
      </mesh>

      {/* Legs and under shelf */}
      {legX.map((x) => (
        <group key={x}>
          <Leg position={[x, 0.44, 0.35]} map={map} />
          <Leg position={[x, 0.44, -0.35]} map={map} />
        </group>
      ))}
      <mesh position={[0.45, 0.2, 0]} receiveShadow>
        <boxGeometry args={[2.0, 0.03, 0.74]} />
        <Steel map={map} roughness={0.35} />
      </mesh>

      {/* Base cabinet under the sink */}
      <mesh position={[-0.94, 0.5, 0]} castShadow>
        <boxGeometry args={[1.0, 0.74, 0.74]} />
        <Steel map={map} roughness={0.28} />
      </mesh>
      {[-1.18, -0.7].map((x) => (
        <mesh key={x} position={[x, 0.62, 0.375]}>
          <boxGeometry args={[0.18, 0.025, 0.025]} />
          <meshStandardMaterial color="#f5f6f8" metalness={1} roughness={0.12} />
        </mesh>
      ))}
      <mesh position={[-0.94, 0.5, 0.372]}>
        <boxGeometry args={[0.004, 0.7, 0.004]} />
        <meshStandardMaterial color="#6b7280" />
      </mesh>

      {/* Sink bowl and tap */}
      <mesh position={[-0.94, 0.927, 0.02]}>
        <boxGeometry args={[0.66, 0.006, 0.5]} />
        <meshStandardMaterial color="#8b929c" metalness={1} roughness={0.12} />
      </mesh>
      <mesh position={[-0.94, 0.93, 0.02]}>
        <boxGeometry args={[0.56, 0.006, 0.4]} />
        <meshStandardMaterial color="#5b626c" metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[-0.94, 1.09, -0.33]}>
        <cylinderGeometry args={[0.022, 0.026, 0.32, 16]} />
        <meshStandardMaterial color="#f8f9fa" metalness={1} roughness={0.08} />
      </mesh>
      <mesh position={[-0.94, 1.25, -0.21]} rotation-y={Math.PI / 2}>
        <torusGeometry args={[0.12, 0.02, 12, 32, Math.PI]} />
        <meshStandardMaterial color="#f8f9fa" metalness={1} roughness={0.08} />
      </mesh>
      <mesh position={[-0.94, 1.2, -0.09]}>
        <cylinderGeometry args={[0.02, 0.016, 0.1, 16]} />
        <meshStandardMaterial color="#f8f9fa" metalness={1} roughness={0.08} />
      </mesh>

      {/* Over shelf on two posts */}
      {[-1.42, -0.46].map((x) => (
        <mesh key={x} position={[x, 1.28, -0.3]}>
          <cylinderGeometry args={[0.02, 0.02, 0.72, 12]} />
          <Steel map={map} />
        </mesh>
      ))}
      <RoundedBox args={[1.1, 0.03, 0.32]} radius={0.008} position={[-0.94, 1.62, -0.24]} castShadow>
        <Steel map={map} roughness={0.25} />
      </RoundedBox>

      {/* Cooking range on the right half */}
      <mesh position={[0.8, 0.932, 0.01]}>
        <boxGeometry args={[1.12, 0.018, 0.66]} />
        <meshStandardMaterial color="#9aa1ab" metalness={0.9} roughness={0.35} />
      </mesh>
      {burners.map((position) => (
        <Burner key={position.join()} position={position} />
      ))}
      {[0.45, 0.7, 0.95, 1.2].map((x) => (
        <mesh key={x} position={[x, 0.84, 0.415]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.028, 0.028, 0.04, 20]} />
          <meshStandardMaterial color="#D21F26" metalness={0.2} roughness={0.35} />
        </mesh>
      ))}

      {/* Exhaust hood with baffle filters, lamp and duct */}
      <group position={[0.8, 2.02, -0.05]}>
        {/* Scale the square frustum in an outer group so it stays rectangular instead of skewing. */}
        <group scale={[1.3, 1, 0.78]}>
          <mesh rotation-y={Math.PI / 4} castShadow>
            <cylinderGeometry args={[0.42, 0.76, 0.46, 4, 1, true]} />
            <meshStandardMaterial
              map={map}
              color="#f1f3f6"
              metalness={0.85}
              roughness={0.24}
              side={THREE.DoubleSide}
              envMapIntensity={1.2}
            />
          </mesh>
        </group>
        {[-0.36, -0.12, 0.12, 0.36].map((x) => (
          <mesh key={x} position={[x, -0.12, -0.1]} rotation-x={0.5}>
            <boxGeometry args={[0.2, 0.26, 0.02]} />
            <meshStandardMaterial color="#7d848e" metalness={1} roughness={0.4} />
          </mesh>
        ))}
        <mesh position={[0, -0.2, 0.18]}>
          <boxGeometry args={[0.5, 0.02, 0.06]} />
          <meshStandardMaterial color="#fff4d6" emissive="#ffd88a" emissiveIntensity={2.2} />
        </mesh>
        <mesh position={[0, 0.62, 0]} castShadow>
          <boxGeometry args={[0.36, 0.8, 0.36]} />
          <Steel map={map} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

// Lightformers give the steel real reflections without downloading an HDR file.
function StudioLighting() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={4} position={[0, 5, -4]} scale={[10, 3, 1]} />
      <Lightformer form="rect" intensity={3} color="#4aa8ec" position={[-5, 1.5, 0]} rotation-y={Math.PI / 2} scale={[10, 2.5, 1]} />
      <Lightformer form="rect" intensity={1.2} color="#ff6b70" position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[10, 2, 1]} />
      <Lightformer form="rect" intensity={2.5} position={[4, 3, 3]} rotation-y={-Math.PI / 4} scale={[6, 3, 1]} />
      <Lightformer form="ring" intensity={2.5} position={[0, 2.5, 5]} scale={3.5} />
      <Lightformer form="rect" intensity={1.5} position={[0, -4, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
    </Environment>
  );
}

export default function KitchenScene({ animate = true }) {
  const wrapper = useRef(null);
  const [visible, setVisible] = useState(true);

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
        aria-label="3D model of a stainless steel kitchen counter with sink, cooking range and exhaust hood"
        role="img"
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 6, 4]} intensity={1.4} />
        <StudioLighting />
        <Float speed={animate ? 1.4 : 0} rotationIntensity={0.15} floatIntensity={animate ? 0.5 : 0}>
          <KitchenModel animate={animate} />
        </Float>
        <ContactShadows position={[0, -1.3, 0]} opacity={0.6} scale={9} blur={2.6} far={3} color="#020617" />
      </Canvas>
    </div>
  );
}
