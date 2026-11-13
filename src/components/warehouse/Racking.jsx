import { useMemo } from 'react';
import * as THREE from 'three';
import { RACK_ROWS_X, RACK_ROW, MID_GAP_HALF_WIDTH } from '../../data/layout';
import { metalTexture, cardboardTexture } from '../../utils/textures';

const { length, bays, levels, bayWidth, levelHeight, depth } = RACK_ROW;
const uprightHeight = levels * levelHeight + 0.6;
// The mid-row walkway swaps one continuous beam run for two shorter runs
// framing a MID_GAP_HALF_WIDTH*2-wide opening centered on z=0.
const beamSegLen = length / 2 - MID_GAP_HALF_WIDTH;
const beamSegZs = [-(MID_GAP_HALF_WIDTH + beamSegLen / 2), MID_GAP_HALF_WIDTH + beamSegLen / 2];

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function Pallet({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 0.14, 1.1]} />
        <meshStandardMaterial color="#a97a4a" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.03, 0]} castShadow>
        <boxGeometry args={[1.1, 0.06, 1.1]} />
        <meshStandardMaterial color="#8a6339" roughness={0.95} />
      </mesh>
    </group>
  );
}

function BoxStack({ position, rand, cardboardMaps, count = 3 }) {
  const boxes = useMemo(() => {
    const arr = [];
    let y = 0.14;
    for (let i = 0; i < count; i++) {
      const w = 0.55 + rand() * 0.35;
      const h = 0.35 + rand() * 0.25;
      const d = 0.55 + rand() * 0.3;
      arr.push({ w, h, d, y: y + h / 2, tex: Math.floor(rand() * cardboardMaps.length) });
      y += h + 0.01;
    }
    return arr;
  }, [rand, count, cardboardMaps]);

  return (
    <group position={position}>
      {boxes.map((b, i) => (
        <mesh key={i} position={[0, b.y, 0]} castShadow receiveShadow>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial map={cardboardMaps[b.tex]} roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

function RackRow({ x, seed, cardboardMaps, uprightMat, beamMat }) {
  const rand = useMemo(() => seeded(seed), [seed]);
  const bayPositions = useMemo(() => {
    const arr = [];
    const start = -length / 2 + bayWidth / 2;
    for (let i = 0; i < bays; i++) arr.push(start + i * bayWidth);
    return arr;
  }, []);

  // Upright frames sit at every bay boundary; the one at z=0 is dropped so
  // the mid-row walkway opening reads as a clean gap between its two posts.
  const uprightZs = useMemo(() => {
    const arr = [];
    for (let i = 0; i <= bays; i++) arr.push(-length / 2 + i * bayWidth);
    return arr.filter((z) => Math.abs(z) >= MID_GAP_HALF_WIDTH);
  }, []);

  // The two bays straddling z=0 are left empty — that's the walkway.
  const stockedBayPositions = useMemo(
    () => bayPositions.filter((z) => Math.abs(z) >= MID_GAP_HALF_WIDTH),
    [bayPositions]
  );

  const filled = useMemo(
    () =>
      stockedBayPositions.flatMap((z) =>
        [0, 1, 2].flatMap((side) =>
          Array.from({ length: levels }).map((_, lvl) => ({
            z,
            side,
            lvl,
            has: rand() > 0.32,
          }))
        )
      ),
    [stockedBayPositions, rand]
  );

  return (
    <group position={[x, 0, 0]}>
      {/* uprights - two frames (front/back of the double rack) */}
      {[-depth, depth].map((side, si) =>
        uprightZs.map((z, i) => (
          <group key={`${si}-${i}`}>
            <mesh position={[side, uprightHeight / 2, z]} castShadow>
              <boxGeometry args={[0.08, uprightHeight, 0.08]} />
              <meshStandardMaterial map={uprightMat} roughness={0.6} metalness={0.4} />
            </mesh>
          </group>
        ))
      )}
      {/* horizontal beams per level, per side — split into two runs so the
          mid-row walkway opening stays clear */}
      {[-depth, depth].map((side, si) =>
        Array.from({ length: levels }).map((_, lvl) =>
          beamSegZs.map((segZ) => (
            <mesh
              key={`${si}-beam-${lvl}-${segZ}`}
              position={[side, 0.4 + lvl * levelHeight, segZ]}
              castShadow
            >
              <boxGeometry args={[0.1, 0.1, beamSegLen]} />
              <meshStandardMaterial map={beamMat} roughness={0.5} metalness={0.4} />
            </mesh>
          ))
        )
      )}
      {/* header beam framing the top of the walkway opening, like a doorway lintel */}
      {[-depth, depth].map((side, si) => (
        <mesh key={`lintel-${si}`} position={[side, uprightHeight - 0.06, 0]} castShadow>
          <boxGeometry args={[0.12, 0.12, MID_GAP_HALF_WIDTH * 2]} />
          <meshStandardMaterial map={beamMat} roughness={0.5} metalness={0.4} />
        </mesh>
      ))}
      {/* diagonal cross bracing (visual detail) */}
      {[-depth, depth].map((side, si) => (
        <mesh key={`brace-${si}`} position={[side, uprightHeight / 2, -length / 2 - 0.3]} rotation={[0, 0, Math.PI / 5]} castShadow>
          <boxGeometry args={[0.04, uprightHeight * 1.05, 0.04]} />
          <meshStandardMaterial map={uprightMat} roughness={0.6} metalness={0.4} />
        </mesh>
      ))}
      {/* pallets + boxes on filled slots */}
      {filled
        .filter((f) => f.has)
        .map((f, i) => {
          const sideX = f.side === 0 ? -depth * 0.55 : f.side === 2 ? depth * 0.55 : 0;
          if (f.side === 1) return null; // middle reserved for aisle clearance visually
          const y = 0.45 + f.lvl * levelHeight;
          return (
            <group key={i} position={[sideX, y, f.z]}>
              <Pallet position={[0, 0, 0]} />
              <BoxStack
                position={[0, 0.14, 0]}
                rand={rand}
                cardboardMaps={cardboardMaps}
                count={1 + Math.floor(rand() * 2)}
              />
            </group>
          );
        })}
    </group>
  );
}

// Painted floor lane marking the mid-row walkway, spanning the full run of
// rack rows so the cut-through reads as a deliberate path, not a gap.
function MidWalkway() {
  const minX = Math.min(...RACK_ROWS_X) - 2;
  const maxX = Math.max(...RACK_ROWS_X) + 2;
  const spanWidth = maxX - minX;
  const cx = (minX + maxX) / 2;
  const gap = MID_GAP_HALF_WIDTH;

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[cx, 0.01, 0]} receiveShadow>
        <planeGeometry args={[spanWidth, gap * 2]} />
        <meshStandardMaterial color="#dff0e6" transparent opacity={0.18} roughness={0.9} />
      </mesh>
      {[-gap, gap].map((z) => (
        <mesh key={z} position={[cx, 0.012, z]}>
          <boxGeometry args={[spanWidth, 0.01, 0.08]} />
          <meshStandardMaterial color="#f5c518" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

export default function Racking() {
  const cardboardMaps = useMemo(() => Array.from({ length: 5 }, (_, i) => cardboardTexture(i)), []);
  const uprightMat = useMemo(() => metalTexture('#c94b2b', [1, 6]), []);
  const beamMat = useMemo(() => metalTexture('#e6a53c', [4, 1]), []);

  return (
    <group>
      {RACK_ROWS_X.map((x, i) => (
        <RackRow
          key={x}
          x={x}
          seed={i * 977 + 13}
          cardboardMaps={cardboardMaps}
          uprightMat={uprightMat}
          beamMat={beamMat}
        />
      ))}
      <MidWalkway />
    </group>
  );
}
