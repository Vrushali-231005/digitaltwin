import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  BUILDING,
  YARD,
  DOCK_DOOR_Z,
  DOCK_DOOR_WIDTH,
  EMERGENCY_EXIT_Z,
  EMERGENCY_EXIT_WIDTH,
} from '../../data/layout';
import {
  concreteFloorTexture,
  floorMarkingsTexture,
  asphaltTexture,
  metalTexture,
  emergencyExitSignTexture,
} from '../../utils/textures';

const { minX, maxX, minZ, maxZ, height, wallThickness: WT } = BUILDING;
const width = maxX - minX;
const depth = maxZ - minZ;
const cx = (minX + maxX) / 2;
const cz = (minZ + maxZ) / 2;

function Floor() {
  const concrete = useMemo(() => concreteFloorTexture([width / 2.5, depth / 2.5]), []);
  const markings = useMemo(() => floorMarkingsTexture(), []);
  const asphalt = useMemo(() => asphaltTexture([12, 12]), []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[cx, 0, cz]} receiveShadow>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial map={concrete} roughness={0.95} metalness={0.02} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[cx, 0.005, cz]} receiveShadow>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial map={markings} transparent roughness={0.9} />
      </mesh>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[(YARD.minX + YARD.maxX) / 2, 0, (YARD.minZ + YARD.maxZ) / 2]}
        receiveShadow
      >
        <planeGeometry args={[YARD.maxX - YARD.minX, YARD.maxZ - YARD.minZ]} />
        <meshStandardMaterial map={asphalt} roughness={1} metalness={0} />
      </mesh>
    </group>
  );
}

// Two-leaf gate hinged at the outer edges of the opening: closed (flush,
// sealing the doorway) by default, swings outward to the exterior (-X) when
// `fireActive` is true, easing back shut on all-clear.
function EmergencyExitDoors({ fireActive }) {
  const leftRef = useRef();
  const rightRef = useRef();
  const swing = useRef(0); // 0 = closed, 1 = fully open

  useFrame((_, delta) => {
    const target = fireActive ? 1 : 0;
    swing.current += (target - swing.current) * Math.min(1, delta * 3.5);
    const angle = swing.current * Math.PI * 0.6;
    if (leftRef.current) leftRef.current.rotation.y = -angle;
    if (rightRef.current) rightRef.current.rotation.y = angle;
  });

  const doorH = height - 2.7;
  const leafWidth = EMERGENCY_EXIT_WIDTH / 2 - 0.06;

  const leaf = (side) => (
    <>
      <mesh position={[-0.04, doorH / 2 + 0.05, side * (leafWidth / 2)]} castShadow>
        <boxGeometry args={[0.08, doorH, leafWidth]} />
        <meshStandardMaterial color="#12a150" roughness={0.4} metalness={0.35} />
      </mesh>
      <mesh position={[-0.12, 1.1, side * (leafWidth / 2)]}>
        <boxGeometry args={[0.06, 0.08, leafWidth - 0.3]} />
        <meshStandardMaterial color="#d8d8d8" roughness={0.3} metalness={0.7} />
      </mesh>
    </>
  );

  return (
    <>
      <group ref={leftRef} position={[0, 0, -EMERGENCY_EXIT_WIDTH / 2]}>
        {leaf(1)}
      </group>
      <group ref={rightRef} position={[0, 0, EMERGENCY_EXIT_WIDTH / 2]}>
        {leaf(-1)}
      </group>
    </>
  );
}

function Walls({ fireActive }) {
  const panel = useMemo(() => metalTexture('#dfe3e8', [4, 2]), []);
  const trim = useMemo(() => metalTexture('#b6431f', [1, 1]), []);
  const exitSign = useMemo(() => emergencyExitSignTexture(), []);
  const wallMat = <meshStandardMaterial map={panel} roughness={0.75} metalness={0.15} />;

  const doorGaps = DOCK_DOOR_Z;
  const doorWidth = DOCK_DOOR_WIDTH;

  // back wall: single gap in the middle for the emergency exit gate
  const exitGapStart = EMERGENCY_EXIT_Z - EMERGENCY_EXIT_WIDTH / 2;
  const exitGapEnd = EMERGENCY_EXIT_Z + EMERGENCY_EXIT_WIDTH / 2;
  const backSegments = [
    { z: minZ + (exitGapStart - minZ) / 2, len: exitGapStart - minZ },
    { z: exitGapEnd + (maxZ - exitGapEnd) / 2, len: maxZ - exitGapEnd },
  ];

  // back wall (minX)
  // front wall has dock doors, so build as segments (maxX side)
  const frontSegments = [];
  let cursor = minZ;
  const sorted = [...doorGaps].sort((a, b) => a - b);
  sorted.forEach((dz) => {
    const gapStart = dz - doorWidth / 2;
    if (gapStart > cursor) {
      const segLen = gapStart - cursor;
      frontSegments.push({ z: cursor + segLen / 2, len: segLen });
    }
    cursor = dz + doorWidth / 2;
  });
  if (cursor < maxZ) {
    frontSegments.push({ z: cursor + (maxZ - cursor) / 2, len: maxZ - cursor });
  }

  return (
    <group>
      {/* back wall, with a gap in the middle for the emergency exit gate */}
      {backSegments.map((s, i) => (
        <mesh key={i} position={[minX, height / 2, s.z]} castShadow receiveShadow>
          <boxGeometry args={[WT, height, s.len]} />
          {wallMat}
        </mesh>
      ))}
      {/* lintel above the emergency exit */}
      <mesh position={[minX, height - 1.25, EMERGENCY_EXIT_Z]} castShadow receiveShadow>
        <boxGeometry args={[WT, 2.5, EMERGENCY_EXIT_WIDTH]} />
        {wallMat}
      </mesh>
      {/* emergency exit gate: green frame, push-bar doors ajar, lit sign */}
      <group position={[minX, 0, EMERGENCY_EXIT_Z]}>
        {/* interior shadow so the opening reads as a doorway once open */}
        <mesh position={[0.4, (height - 2.7) / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[EMERGENCY_EXIT_WIDTH - 0.3, height - 2.7]} />
          <meshBasicMaterial color="#05070a" transparent opacity={0.55} />
        </mesh>
        {/* slim door-frame posts at the edges of the opening (not filling it) */}
        {[-1, 1].map((side) => (
          <mesh key={side} position={[0, (height - 2.7) / 2, side * (EMERGENCY_EXIT_WIDTH / 2 + 0.07)]}>
            <boxGeometry args={[0.14, height - 2.7, 0.14]} />
            <meshStandardMaterial color="#0d9b4a" roughness={0.5} metalness={0.3} />
          </mesh>
        ))}
        {/* two-leaf gate: closed by default, swings open on fire alarm */}
        <EmergencyExitDoors fireActive={fireActive} />
        {/* illuminated EXIT sign above the lintel */}
        <mesh position={[0.2, height - 0.55, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[1.6, 0.55]} />
          <meshStandardMaterial
            map={exitSign}
            emissive="#0d9b4a"
            emissiveMap={exitSign}
            emissiveIntensity={1.4}
            toneMapped={false}
            side={THREE.DoubleSide}
          />
        </mesh>
        <pointLight position={[0.6, height - 1, 0]} color="#22c55e" distance={9} decay={2} intensity={2.4} />
        {/* exterior landing pad */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.6, 0.01, 0]} receiveShadow>
          <planeGeometry args={[3.2, EMERGENCY_EXIT_WIDTH + 1]} />
          <meshStandardMaterial color="#5c6570" roughness={0.95} />
        </mesh>
      </group>
      {/* side walls */}
      <mesh position={[cx, height / 2, minZ]} castShadow receiveShadow>
        <boxGeometry args={[width, height, WT]} />
        {wallMat}
      </mesh>
      <mesh position={[cx, height / 2, maxZ]} castShadow receiveShadow>
        <boxGeometry args={[width, height, WT]} />
        {wallMat}
      </mesh>
      {/* front wall with dock door gaps */}
      {frontSegments.map((s, i) => (
        <mesh key={i} position={[maxX, height / 2, s.z]} castShadow receiveShadow>
          <boxGeometry args={[WT, height, s.len]} />
          {wallMat}
        </mesh>
      ))}
      {/* lintels above doors */}
      {sorted.map((dz, i) => (
        <mesh key={i} position={[maxX, height - 1.25, dz]} castShadow receiveShadow>
          <boxGeometry args={[WT, 2.5, doorWidth]} />
          {wallMat}
        </mesh>
      ))}
      {/* dock doors (roller shutters, rolled up / open) */}
      {sorted.map((dz, i) => (
        <group key={i} position={[maxX, 0, dz]}>
          {/* rolled-up shutter housing, tucked under the lintel */}
          <mesh position={[0, height - 1.05, 0]}>
            <cylinderGeometry args={[0.28, 0.28, doorWidth - 0.1, 12]} />
            <meshStandardMaterial color="#6b7280" roughness={0.5} metalness={0.6} />
          </mesh>
          {/* side guide tracks */}
          {[-(doorWidth / 2 - 0.08), doorWidth / 2 - 0.08].map((z) => (
            <mesh key={z} position={[0.06, height / 2 - 0.6, z]}>
              <boxGeometry args={[0.1, height - 1.2, 0.08]} />
              <meshStandardMaterial color="#4b5563" roughness={0.5} metalness={0.5} />
            </mesh>
          ))}
          {/* threshold guide rail */}
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.15, 0.06, doorWidth - 0.2]} />
            <meshStandardMaterial color="#3a4048" roughness={0.6} metalness={0.4} />
          </mesh>
        </group>
      ))}
      {/* red safety trim along base, skipping the emergency exit opening */}
      {backSegments.map((s, i) => (
        <mesh key={i} position={[minX + 0.16, 0.15, s.z]}>
          <boxGeometry args={[0.05, 0.3, s.len]} />
          <meshStandardMaterial map={trim} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function Roof() {
  const trussCount = 9;
  const trussSpacing = depth / (trussCount - 1);
  return (
    <group>
      <mesh position={[cx, height + 0.05, cz]} receiveShadow>
        <boxGeometry args={[width, 0.1, depth]} />
        <meshStandardMaterial color="#4a5568" roughness={0.9} />
      </mesh>
      {Array.from({ length: trussCount }).map((_, i) => (
        <mesh key={i} position={[cx, height - 0.3, minZ + i * trussSpacing]} castShadow>
          <boxGeometry args={[width, 0.5, 0.15]} />
          <meshStandardMaterial color="#2d3748" roughness={0.6} metalness={0.4} />
        </mesh>
      ))}
      {/* skylight strip */}
      <mesh position={[cx - width / 4, height + 0.06, cz]}>
        <boxGeometry args={[width / 6, 0.05, depth * 0.9]} />
        <meshStandardMaterial color="#bcd8f0" transparent opacity={0.4} emissive="#89c4f4" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function CeilingLights() {
  const positions = useMemo(() => {
    const arr = [];
    for (let x = minX + 5; x < maxX - 2; x += 10) {
      for (let z = minZ + 5; z < maxZ - 2; z += 10) {
        arr.push([x, height - 0.6, z]);
      }
    }
    return arr;
  }, []);

  return (
    <group>
      {positions.map((p, i) => (
        <group key={i} position={p}>
          <mesh>
            <boxGeometry args={[1.4, 0.12, 0.35]} />
            <meshStandardMaterial color="#f4f4f2" emissive="#fff6dd" emissiveIntensity={2.2} toneMapped={false} />
          </mesh>
          <pointLight
            position={[0, -0.2, 0]}
            intensity={6}
            distance={11}
            decay={2}
            color="#fff2d6"
          />
        </group>
      ))}
    </group>
  );
}

export default function Shell({ fireActive }) {
  return (
    <group>
      <Floor />
      <Walls fireActive={fireActive} />
      <Roof />
      <CeilingLights />
    </group>
  );
}
