import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePathFollower } from '../../utils/usePathFollower';
import { metalTexture, cardboardTexture } from '../../utils/textures';

function Wheel({ position }) {
  return (
    <mesh position={position} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.32, 0.32, 0.26, 16]} />
      <meshStandardMaterial color="#111417" roughness={0.9} />
    </mesh>
  );
}

// The truck model itself, driven purely by its own internal clock (lift
// cycle, mast sway, beacon spin) — position/heading are the caller's job.
// Exported so the forklift traffic sim (many units, position driven by a
// shared fleet simulation instead of a single path) can reuse the same
// visual without duplicating it.
export function ForkliftBody({ playing = true }) {
  const mastRef = useRef();
  const forkRef = useRef();
  const beacon = useRef();

  const bodyMat = useMemo(() => metalTexture('#f2b90f', [1, 1]), []);
  const boxTex = useMemo(() => cardboardTexture(7), []);

  useFrame((state) => {
    if (!playing) return;
    const t = state.clock.getElapsedTime();
    const lift = 0.4 + (Math.sin(t * 0.6) * 0.5 + 0.5) * 1.4;
    if (forkRef.current) forkRef.current.position.y = lift;
    if (mastRef.current) mastRef.current.rotation.z = Math.sin(t * 0.4) * 0.02;
    if (beacon.current) beacon.current.rotation.y = t * 8;
  });

  return (
    <>
      {/* chassis */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 0.5, 1.9]} />
        <meshStandardMaterial map={bodyMat} roughness={0.5} metalness={0.4} />
      </mesh>
      {/* counterweight */}
      <mesh position={[0, 0.55, -1.05]} castShadow>
        <boxGeometry args={[0.9, 0.7, 0.4]} />
        <meshStandardMaterial color="#1c1f24" roughness={0.6} metalness={0.3} />
      </mesh>
      {/* cab / overhead guard */}
      <group position={[0, 0.7, -0.15]}>
        <mesh position={[0, 0.35, 0]} castShadow>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        {[-0.45, 0.45].map((x) =>
          [-0.7, 0.55].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 0.75, z]} castShadow>
              <boxGeometry args={[0.06, 1.5, 0.06]} />
              <meshStandardMaterial map={bodyMat} roughness={0.5} metalness={0.4} />
            </mesh>
          ))
        )}
        <mesh position={[0, 1.5, -0.075]} castShadow>
          <boxGeometry args={[1, 0.08, 1.3]} />
          <meshStandardMaterial map={bodyMat} roughness={0.5} metalness={0.4} />
        </mesh>
        {/* seat */}
        <mesh position={[0, 0.55, -0.5]} castShadow>
          <boxGeometry args={[0.45, 0.4, 0.45]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
        </mesh>
        {/* beacon light */}
        <group ref={beacon} position={[0, 1.62, 0.4]}>
          <mesh castShadow>
            <coneGeometry args={[0.09, 0.16, 8]} />
            <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={1.5} toneMapped={false} />
          </mesh>
        </group>
      </group>
      {/* mast */}
      <group ref={mastRef} position={[0, 0.35, 1.0]}>
        {[-0.35, 0.35].map((x) => (
          <mesh key={x} position={[x, 1.1, 0]} castShadow>
            <boxGeometry args={[0.08, 2.2, 0.1]} />
            <meshStandardMaterial color="#2b2f36" roughness={0.4} metalness={0.6} />
          </mesh>
        ))}
        {/* forks + carried pallet */}
        <group ref={forkRef} position={[0, 0.4, 0.35]}>
          {[-0.28, 0.28].map((x) => (
            <mesh key={x} position={[x, 0, 0.35]} castShadow>
              <boxGeometry args={[0.1, 0.06, 0.9]} />
              <meshStandardMaterial color="#3a3f47" roughness={0.5} metalness={0.5} />
            </mesh>
          ))}
          <mesh position={[0, 0.28, 0.4]} castShadow>
            <boxGeometry args={[0.75, 0.5, 0.7]} />
            <meshStandardMaterial map={boxTex} roughness={0.85} />
          </mesh>
        </group>
      </group>
      {/* wheels */}
      <Wheel position={[-0.58, 0.32, 0.6]} />
      <Wheel position={[0.58, 0.32, 0.6]} />
      <Wheel position={[-0.55, 0.32, -0.85]} />
      <Wheel position={[0.55, 0.32, -0.85]} />
    </>
  );
}

export default function Forklift({ path, speed = 1.8, playing = true }) {
  const group = useRef();
  const tick = usePathFollower(path, speed);

  useFrame((_, delta) => {
    if (!playing) return;
    if (group.current) tick(group.current, delta);
  });

  return (
    <group ref={group}>
      <ForkliftBody playing={playing} />
    </group>
  );
}
