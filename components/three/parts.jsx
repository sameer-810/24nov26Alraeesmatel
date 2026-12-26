'use client';

import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// Shared stainless-steel parts and the single-product models used by the hero showcase.
// Units are metres with the floor at y = 0.

// Procedural brushed-steel texture: fine horizontal streaks on a light grey base.
export function useBrushedTexture() {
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

export function Steel({ map, roughness = 0.3, color = '#e6e9ee' }) {
  return <meshStandardMaterial map={map} color={color} metalness={0.95} roughness={roughness} envMapIntensity={1.3} />;
}

export function Chrome() {
  return <meshStandardMaterial color="#f8f9fa" metalness={1} roughness={0.08} />;
}

export function Leg({ position, height = 0.86, map }) {
  return (
    <mesh position={position} castShadow>
      <cylinderGeometry args={[0.028, 0.028, height, 16]} />
      <Steel map={map} />
    </mesh>
  );
}

export function Burner({ position }) {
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

// Gooseneck tap standing behind a sink bowl centred on x.
export function Tap({ x }) {
  return (
    <group position-x={x}>
      <mesh position={[0, 1.09, -0.33]}>
        <cylinderGeometry args={[0.022, 0.026, 0.32, 16]} />
        <Chrome />
      </mesh>
      <mesh position={[0, 1.25, -0.21]} rotation-y={Math.PI / 2}>
        <torusGeometry args={[0.12, 0.02, 12, 32, Math.PI]} />
        <Chrome />
      </mesh>
      <mesh position={[0, 1.2, -0.09]}>
        <cylinderGeometry args={[0.02, 0.016, 0.1, 16]} />
        <Chrome />
      </mesh>
    </group>
  );
}

// Product: Tables, Over Shelf & Base Cabinet.
export function WorkTable({ map }) {
  return (
    <group>
      <RoundedBox args={[2.4, 0.05, 0.8]} radius={0.012} position={[0, 0.9, 0]} castShadow receiveShadow>
        <Steel map={map} roughness={0.22} />
      </RoundedBox>
      <mesh position={[0, 0.985, -0.385]}>
        <boxGeometry args={[2.4, 0.12, 0.03]} />
        <Steel map={map} />
      </mesh>
      {[-1.15, -0.25, 1.15].map((x) => (
        <group key={x}>
          <Leg position={[x, 0.44, 0.34]} map={map} />
          <Leg position={[x, 0.44, -0.34]} map={map} />
        </group>
      ))}
      <mesh position={[0.45, 0.2, 0]} receiveShadow>
        <boxGeometry args={[1.4, 0.03, 0.72]} />
        <Steel map={map} roughness={0.35} />
      </mesh>
      <mesh position={[-0.7, 0.5, 0]} castShadow>
        <boxGeometry args={[0.9, 0.74, 0.72]} />
        <Steel map={map} roughness={0.28} />
      </mesh>
      {[-0.92, -0.48].map((x) => (
        <mesh key={x} position={[x, 0.62, 0.365]}>
          <boxGeometry args={[0.16, 0.025, 0.025]} />
          <meshStandardMaterial color="#f5f6f8" metalness={1} roughness={0.12} />
        </mesh>
      ))}
      <mesh position={[-0.7, 0.5, 0.362]}>
        <boxGeometry args={[0.004, 0.7, 0.004]} />
        <meshStandardMaterial color="#6b7280" />
      </mesh>
      {[-1.05, 1.05].map((x) => (
        <mesh key={x} position={[x, 1.3, -0.3]}>
          <cylinderGeometry args={[0.02, 0.02, 0.76, 12]} />
          <Steel map={map} />
        </mesh>
      ))}
      {[1.32, 1.66].map((y) => (
        <RoundedBox key={y} args={[2.2, 0.03, 0.32]} radius={0.008} position={[0, y, -0.24]} castShadow>
          <Steel map={map} roughness={0.25} />
        </RoundedBox>
      ))}
    </group>
  );
}

// Product: Washing Sinks (double bowl with taps and under shelf).
export function WashingSink({ map }) {
  const bowls = [-0.42, 0.42];
  return (
    <group>
      <RoundedBox args={[1.7, 0.05, 0.75]} radius={0.012} position={[0, 0.9, 0]} castShadow receiveShadow>
        <Steel map={map} roughness={0.22} />
      </RoundedBox>
      <mesh position={[0, 1.02, -0.36]}>
        <boxGeometry args={[1.7, 0.2, 0.03]} />
        <Steel map={map} />
      </mesh>
      {bowls.map((x) => (
        <group key={x} position-x={x}>
          <mesh position={[0, 0.927, 0.02]}>
            <boxGeometry args={[0.66, 0.006, 0.5]} />
            <meshStandardMaterial color="#8b929c" metalness={1} roughness={0.12} />
          </mesh>
          <mesh position={[0, 0.93, 0.02]}>
            <boxGeometry args={[0.56, 0.006, 0.4]} />
            <meshStandardMaterial color="#5b626c" metalness={1} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.72, 0.02]} castShadow>
            <boxGeometry args={[0.58, 0.32, 0.44]} />
            <Steel map={map} roughness={0.3} />
          </mesh>
        </group>
      ))}
      <Tap x={-0.42} />
      <Tap x={0.42} />
      {[-0.8, 0.8].map((x) => (
        <group key={x}>
          <Leg position={[x, 0.44, 0.32]} map={map} />
          <Leg position={[x, 0.44, -0.32]} map={map} />
        </group>
      ))}
      <mesh position={[0, 0.2, 0]} receiveShadow>
        <boxGeometry args={[1.62, 0.03, 0.66]} />
        <Steel map={map} roughness={0.35} />
      </mesh>
    </group>
  );
}

// Product: Cooking Range (four burners over an oven).
export function CookingRange({ map }) {
  const burners = [
    [-0.27, -0.17],
    [0.27, -0.17],
    [-0.27, 0.17],
    [0.27, 0.17],
  ];
  return (
    <group>
      <RoundedBox args={[1.1, 0.78, 0.8]} radius={0.015} position={[0, 0.49, 0]} castShadow receiveShadow>
        <Steel map={map} roughness={0.28} />
      </RoundedBox>
      <mesh position={[0, 0.89, 0]}>
        <boxGeometry args={[1.08, 0.018, 0.74]} />
        <meshStandardMaterial color="#9aa1ab" metalness={0.9} roughness={0.35} />
      </mesh>
      {burners.map(([x, z]) => (
        <Burner key={`${x}${z}`} position={[x, 0.905, z]} />
      ))}
      <mesh position={[0, 1.03, -0.385]}>
        <boxGeometry args={[1.1, 0.28, 0.03]} />
        <Steel map={map} />
      </mesh>
      {[-0.36, -0.12, 0.12, 0.36].map((x) => (
        <mesh key={x} position={[x, 0.79, 0.415]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.028, 0.028, 0.04, 20]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
      <mesh position={[0, 0.42, 0.405]}>
        <boxGeometry args={[0.9, 0.46, 0.015]} />
        <Steel map={map} roughness={0.2} color="#d7dbe1" />
      </mesh>
      <mesh position={[0, 0.43, 0.414]}>
        <boxGeometry args={[0.6, 0.2, 0.006]} />
        <meshStandardMaterial color="#0b1220" metalness={0.6} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.62, 0.45]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.016, 0.016, 0.7, 12]} />
        <Chrome />
      </mesh>
      {[-0.3, 0.3].map((x) => (
        <mesh key={x} position={[x, 0.62, 0.43]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.012, 0.012, 0.05, 8]} />
          <Chrome />
        </mesh>
      ))}
      {[-0.48, 0.48].map((x) => (
        <group key={x}>
          <Leg position={[x, 0.05, 0.33]} height={0.1} map={map} />
          <Leg position={[x, 0.05, -0.33]} height={0.1} map={map} />
        </group>
      ))}
    </group>
  );
}

// Product: Exhaust Hood (baffle filters, lamp and duct).
export function ExhaustHood({ map }) {
  return (
    <group position-y={0.75}>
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
        <mesh position-y={0.23}>
          <boxGeometry args={[0.6, 0.01, 0.6]} />
          <Steel map={map} />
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
  );
}

