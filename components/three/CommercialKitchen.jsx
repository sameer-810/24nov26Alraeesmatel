'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { Chrome, CookingRange, ExhaustHood, Leg, Steel, WashingSink } from './parts';

// A complete commercial kitchen built from independent pieces of equipment.
// Each piece has its own group, so it can enter on its own path during assembly and
// move out along its own direction in the exploded view.

const STAGE_GAP = 0.75; // seconds between assembly stages
const MOVE = 1.1; // seconds each piece takes to settle into place
const easeOutCubic = (t) => 1 - (1 - t) ** 3;
const smoothstep = (t) => t * t * (3 - 2 * t);
const clamp01 = (t) => Math.min(1, Math.max(0, t));

// Product: plain stainless worktable, under shelf on the right so a waste bin fits on the left.
function Worktable({ map }) {
  return (
    <group>
      <RoundedBox args={[1.6, 0.05, 0.75]} radius={0.012} position={[0, 0.9, 0]} castShadow receiveShadow>
        <Steel map={map} roughness={0.22} />
      </RoundedBox>
      <mesh position={[0, 0.985, -0.36]}>
        <boxGeometry args={[1.6, 0.12, 0.03]} />
        <Steel map={map} />
      </mesh>
      {[-0.76, 0.05, 0.76].map((x) => (
        <group key={x}>
          <Leg position={[x, 0.44, 0.32]} map={map} />
          <Leg position={[x, 0.44, -0.32]} map={map} />
        </group>
      ))}
      <mesh position={[0.4, 0.2, 0]} receiveShadow>
        <boxGeometry args={[0.72, 0.03, 0.66]} />
        <Steel map={map} roughness={0.35} />
      </mesh>
    </group>
  );
}

// Product: two-tier wall shelf on triangular brackets.
function WallShelves({ map }) {
  return (
    <group>
      {[0, 0.36].map((y) => (
        <group key={y} position-y={y}>
          <mesh castShadow>
            <boxGeometry args={[1.5, 0.025, 0.34]} />
            <Steel map={map} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.04, -0.16]}>
            <boxGeometry args={[1.5, 0.08, 0.015]} />
            <Steel map={map} />
          </mesh>
          {[-0.62, 0.62].map((x) => (
            <mesh key={x} position={[x, -0.1, -0.08]} rotation-x={Math.PI / 4}>
              <boxGeometry args={[0.012, 0.2, 0.2]} />
              <Steel map={map} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

// Product: wall cabinet with two sliding doors.
function WallCabinet({ map }) {
  return (
    <group>
      <RoundedBox args={[1.5, 0.55, 0.36]} radius={0.01} castShadow>
        <Steel map={map} roughness={0.28} />
      </RoundedBox>
      {[
        [-0.36, 0.19],
        [0.36, 0.2],
      ].map(([x, z]) => (
        <group key={x}>
          <mesh position={[x, 0, z]}>
            <boxGeometry args={[0.74, 0.47, 0.012]} />
            <Steel map={map} roughness={0.18} color="#dde1e7" />
          </mesh>
          <mesh position={[x + (x < 0 ? 0.3 : -0.3), 0, z + 0.012]}>
            <boxGeometry args={[0.02, 0.16, 0.012]} />
            <Chrome />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Product: pedal waste bin.
function WasteBin({ map }) {
  return (
    <group>
      <mesh position-y={0.3} castShadow>
        <cylinderGeometry args={[0.17, 0.155, 0.56, 32]} />
        <Steel map={map} roughness={0.2} />
      </mesh>
      <mesh position-y={0.6}>
        <cylinderGeometry args={[0.18, 0.18, 0.04, 32]} />
        <Chrome />
      </mesh>
      <mesh position={[0, 0.04, 0.17]}>
        <boxGeometry args={[0.12, 0.025, 0.08]} />
        <meshStandardMaterial color="#2b2f36" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

// Product: Bain Marie (hot food storage) with pans, sneeze guard and tray rail.
function BainMarie({ map }) {
  return (
    <group>
      <RoundedBox args={[1.3, 0.8, 0.72]} radius={0.015} position={[0, 0.5, 0]} castShadow receiveShadow>
        <Steel map={map} roughness={0.28} />
      </RoundedBox>
      <mesh position={[0, 0.91, 0]}>
        <boxGeometry args={[1.3, 0.02, 0.72]} />
        <Steel map={map} roughness={0.2} />
      </mesh>
      {[-0.45, -0.15, 0.15, 0.45].map((x) => (
        <group key={x} position={[x, 0.925, 0.02]}>
          <mesh>
            <boxGeometry args={[0.27, 0.01, 0.46]} />
            <meshStandardMaterial color="#5b626c" metalness={1} roughness={0.2} />
          </mesh>
          <mesh position-y={0.02}>
            <boxGeometry args={[0.25, 0.02, 0.44]} />
            <Steel map={map} roughness={0.15} color="#eef0f3" />
          </mesh>
        </group>
      ))}
      {[-0.6, 0.6].map((x) => (
        <mesh key={x} position={[x, 1.15, -0.2]}>
          <cylinderGeometry args={[0.015, 0.015, 0.46, 12]} />
          <Chrome />
        </mesh>
      ))}
      <mesh position={[0, 1.33, -0.05]} rotation-x={-0.5}>
        <boxGeometry args={[1.24, 0.01, 0.4]} />
        <meshStandardMaterial color="#cfe8ff" metalness={0.1} roughness={0.05} transparent opacity={0.28} />
      </mesh>
      {[0.42, 0.5, 0.58].map((z) => (
        <mesh key={z} position={[0, 0.78, z]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.012, 0.012, 1.3, 10]} />
          <Chrome />
        </mesh>
      ))}
      {[-0.32, 0.32].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.45, 0.365]}>
            <boxGeometry args={[0.6, 0.6, 0.012]} />
            <Steel map={map} roughness={0.18} color="#dde1e7" />
          </mesh>
          <mesh position={[x + (x < 0 ? 0.24 : -0.24), 0.45, 0.378]}>
            <boxGeometry args={[0.02, 0.18, 0.012]} />
            <Chrome />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Product: upright shelving rack with four shelves.
function UprightRack({ map }) {
  const posts = [
    [-0.43, -0.2],
    [0.43, -0.2],
    [-0.43, 0.2],
    [0.43, 0.2],
  ];
  return (
    <group>
      {posts.map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.9, z]} castShadow>
          <boxGeometry args={[0.035, 1.8, 0.035]} />
          <Steel map={map} />
        </mesh>
      ))}
      {[0.18, 0.7, 1.22, 1.74].map((y) => (
        <mesh key={y} position-y={y} castShadow receiveShadow>
          <boxGeometry args={[0.9, 0.025, 0.44]} />
          <Steel map={map} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

// Layout: sink, worktable and cooking range along the back line, wall shelves and a wall
// cabinet above, the bin under the worktable, an upright rack on the left return and the
// bain marie as a service counter on the right return.
// stage: assembly order; from: entry offset; explode: offset in the full exploded view.
const PARTS = [
  { key: 'sink', Model: WashingSink, stage: 0, position: [-1.6, 0, 0], from: [-3, 0, 0], explode: [-0.6, 0, 1.1] },
  { key: 'table', Model: Worktable, stage: 1, position: [0.1, 0, 0], from: [0, 0, 3], explode: [0, 0, 1.0] },
  { key: 'shelves', Model: WallShelves, stage: 2, position: [0.1, 1.45, -0.27], from: [0, 2.5, 0], explode: [0, 0.8, -0.5] },
  { key: 'cabinet', Model: WallCabinet, stage: 3, position: [-1.6, 1.83, -0.25], from: [0, 2.5, -0.5], explode: [-0.3, 1.1, -0.4] },
  { key: 'bin', Model: WasteBin, stage: 4, position: [-0.38, 0, 0.05], from: [0, 0, 3], explode: [-0.2, 0, 1.7] },
  { key: 'bainMarie', Model: BainMarie, stage: 5, position: [2.6, 0, 0.75], rotationY: Math.PI / 2, from: [3, 0, 0], explode: [1.0, 0, -0.2] },
  { key: 'range', Model: CookingRange, stage: 6, position: [1.5, 0, 0], from: [0, 0, 3], explode: [0.4, 0, 1.0] },
  { key: 'hood', Model: ExhaustHood, stage: 6.4, position: [1.5, 1.27, -0.05], from: [0, 2.5, 0], explode: [0, 1.3, 0] },
  { key: 'rack', Model: UprightRack, stage: 6.8, position: [-2.85, 0, 0.55], rotationY: Math.PI / 2, from: [-3, 0, 0], explode: [-1.1, 0, 0.2] },
];

// Seconds from the first stage until the last piece has settled.
export const ASSEMBLY_END = Math.max(...PARTS.map((part) => part.stage)) * STAGE_GAP + MOVE;

// `state.current` is written by the showcase each frame: { assembly: seconds, explode: 0..1 }.
export default function CommercialKitchen({ map, state }) {
  const groups = useRef([]);

  useFrame(() => {
    const { assembly, explode } = state.current;
    const spread = smoothstep(clamp01(explode));
    PARTS.forEach((part, index) => {
      const group = groups.current[index];
      if (!group) return;
      const local = clamp01((assembly - part.stage * STAGE_GAP) / MOVE);
      const settle = easeOutCubic(local);
      const enter = 1 - settle;
      group.position.set(
        part.position[0] + part.from[0] * enter + part.explode[0] * spread,
        part.position[1] + part.from[1] * enter + part.explode[1] * spread,
        part.position[2] + part.from[2] * enter + part.explode[2] * spread,
      );
      group.scale.setScalar(Math.max(1e-4, smoothstep(clamp01(local / 0.35))));
    });
  });

  // Offset so the layout rotates around its own centre.
  return (
    <group position={[0.07, 0, -0.47]}>
      {PARTS.map(({ key, Model, position, rotationY = 0 }, index) => (
        <group key={key} ref={(node) => (groups.current[index] = node)} position={position} rotation-y={rotationY}>
          <Model map={map} />
        </group>
      ))}
    </group>
  );
}
