import { useMemo } from 'react';
import {
  SITE,
  GROUND_RADIUS,
  CITY_BUILDINGS,
  TREES,
  PARKING_SPOTS,
  BUILDING,
} from '../../data/layout';
import {
  grassTexture,
  buildingFacadeTexture,
  asphaltTexture,
} from '../../utils/textures';

function Ground() {
  const grass = useMemo(() => grassTexture(), []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
      <circleGeometry args={[GROUND_RADIUS, 64]} />
      <meshStandardMaterial map={grass} roughness={1} />
    </mesh>
  );
}

function Fence() {
  const { fenceMinX, fenceMaxX, fenceMinZ, fenceMaxZ } = SITE;
  const postH = 2.4;
  const posts = useMemo(() => {
    const arr = [];
    const spacing = 4;
    for (let x = fenceMinX; x <= fenceMaxX; x += spacing) {
      arr.push([x, fenceMinZ]);
      arr.push([x, fenceMaxZ]);
    }
    for (let z = fenceMinZ + spacing; z < fenceMaxZ; z += spacing) {
      arr.push([fenceMinX, z]);
      arr.push([fenceMaxX, z]);
    }
    return arr;
  }, [fenceMinX, fenceMaxX, fenceMinZ, fenceMaxZ]);

  const railMat = <meshStandardMaterial color="#9aa3ad" roughness={0.6} metalness={0.4} />;

  return (
    <group>
      {posts.map(([x, z], i) => (
        <mesh key={i} position={[x, postH / 2, z]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, postH, 6]} />
          <meshStandardMaterial color="#5b6470" roughness={0.7} metalness={0.3} />
        </mesh>
      ))}
      {/* rails along the four sides */}
      {[0.6, 1.4, 2.2].map((y) => (
        <group key={y}>
          <mesh position={[(fenceMinX + fenceMaxX) / 2, y, fenceMinZ]}>
            <boxGeometry args={[fenceMaxX - fenceMinX, 0.04, 0.04]} />
            {railMat}
          </mesh>
          <mesh position={[(fenceMinX + fenceMaxX) / 2, y, fenceMaxZ]}>
            <boxGeometry args={[fenceMaxX - fenceMinX, 0.04, 0.04]} />
            {railMat}
          </mesh>
          <mesh position={[fenceMinX, y, (fenceMinZ + fenceMaxZ) / 2]}>
            <boxGeometry args={[0.04, 0.04, fenceMaxZ - fenceMinZ]} />
            {railMat}
          </mesh>
          <mesh position={[fenceMaxX, y, (fenceMinZ + fenceMaxZ) / 2]}>
            <boxGeometry args={[0.04, 0.04, fenceMaxZ - fenceMinZ]} />
            {railMat}
          </mesh>
        </group>
      ))}
    </group>
  );
}

function AccessRoad() {
  const asphalt = useMemo(() => asphaltTexture([6, 6]), []);
  const { fenceMinX, fenceMaxX, fenceMinZ, fenceMaxZ } = SITE;
  const roadWidth = 7;
  const outer = 6; // offset outside the fence
  const rOuterMinX = fenceMinX - outer;
  const rOuterMaxX = fenceMaxX + outer;
  const rOuterMinZ = fenceMinZ - outer;
  const rOuterMaxZ = fenceMaxZ + outer;

  const segments = [
    // north & south segments
    { pos: [(rOuterMinX + rOuterMaxX) / 2, 0, rOuterMinZ - roadWidth / 2], size: [rOuterMaxX - rOuterMinX + roadWidth * 2, roadWidth] },
    { pos: [(rOuterMinX + rOuterMaxX) / 2, 0, rOuterMaxZ + roadWidth / 2], size: [rOuterMaxX - rOuterMinX + roadWidth * 2, roadWidth] },
    // east & west segments
    { pos: [rOuterMinX - roadWidth / 2, 0, (rOuterMinZ + rOuterMaxZ) / 2], size: [roadWidth, rOuterMaxZ - rOuterMinZ] },
    { pos: [rOuterMaxX + roadWidth / 2, 0, (rOuterMinZ + rOuterMaxZ) / 2], size: [roadWidth, rOuterMaxZ - rOuterMinZ] },
  ];

  return (
    <group>
      {segments.map((s, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[s.pos[0], 0.02, s.pos[2]]} receiveShadow>
          <planeGeometry args={s.size} />
          <meshStandardMaterial map={asphalt} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

function StreetLamps() {
  const { fenceMinX, fenceMaxX, fenceMinZ } = SITE;
  const positions = useMemo(() => {
    const arr = [];
    for (let x = fenceMinX + 4; x < fenceMaxX; x += 20) {
      arr.push([x, fenceMinZ - 9]);
    }
    return arr;
  }, [fenceMinX, fenceMaxX, fenceMinZ]);

  return (
    <group>
      {positions.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 3, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.08, 6, 8]} />
            <meshStandardMaterial color="#2b2f36" roughness={0.6} metalness={0.5} />
          </mesh>
          <mesh position={[0, 6, 0.4]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.8, 8]} />
            <meshStandardMaterial color="#2b2f36" roughness={0.6} metalness={0.5} />
          </mesh>
          <mesh position={[0, 5.9, 0.8]}>
            <sphereGeometry args={[0.14, 10, 10]} />
            <meshStandardMaterial color="#fff3c4" emissive="#ffe9a8" emissiveIntensity={1.4} toneMapped={false} />
          </mesh>
          <pointLight position={[0, 5.9, 0.8]} intensity={4} distance={10} decay={2} color="#ffe9a8" />
        </group>
      ))}
    </group>
  );
}

function Tree({ x, z, scale }) {
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.22, 2, 6]} />
        <meshStandardMaterial color="#5a4230" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.6, 0]} castShadow>
        <coneGeometry args={[1.3, 2.4, 8]} />
        <meshStandardMaterial color="#3f6b3a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 3.7, 0]} castShadow>
        <coneGeometry args={[0.95, 1.8, 8]} />
        <meshStandardMaterial color="#487a42" roughness={0.85} />
      </mesh>
    </group>
  );
}

function CityBuilding({ x, z, w, d, h, hue }) {
  const tex = useMemo(() => buildingFacadeTexture(hue), [hue]);
  return (
    <mesh position={[x, h / 2, z]} castShadow receiveShadow>
      <boxGeometry args={[w, h, d]} />
      <meshStandardMaterial map={tex} roughness={0.8} metalness={0.1} />
    </mesh>
  );
}

function ParkedCar({ x, z, colorHex }) {
  return (
    <group position={[x, 0, z]} rotation={[0, Math.PI / 2, 0]}>
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[1.75, 0.5, 3.9]} />
        <meshStandardMaterial color={colorHex} roughness={0.35} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.82, -0.2]} castShadow>
        <boxGeometry args={[1.55, 0.42, 2.1]} />
        <meshStandardMaterial color="#101418" roughness={0.2} metalness={0.6} />
      </mesh>
      {[
        [-0.8, 1.3],
        [0.8, 1.3],
        [-0.8, -1.3],
        [0.8, -1.3],
      ].map(([ox, oz], i) => (
        <mesh key={i} position={[ox, 0.22, oz]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.2, 12]} />
          <meshStandardMaterial color="#111" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

const CAR_COLORS = ['#c23b3b', '#2f5fa8', '#e6e6e6', '#3a3a3a', '#d9a441'];

export default function CityEnvironment() {
  return (
    <group>
      <Ground />
      <AccessRoad />
      <Fence />
      <StreetLamps />

      {TREES.map((t, i) => (
        <Tree key={i} x={t.x} z={t.z} scale={t.scale} />
      ))}

      {CITY_BUILDINGS.map((b, i) => (
        <CityBuilding key={i} {...b} />
      ))}

      {PARKING_SPOTS.map((p, i) => (
        <ParkedCar key={i} x={p.x} z={p.z} colorHex={CAR_COLORS[i % CAR_COLORS.length]} />
      ))}

      {/* small entrance sign near the main dock wall */}
      <group position={[BUILDING.maxX + 6, 0, BUILDING.minZ - 6]}>
        <mesh position={[0, 1.3, 0]} castShadow>
          <boxGeometry args={[0.12, 2.6, 0.12]} />
          <meshStandardMaterial color="#2b2f36" roughness={0.6} metalness={0.4} />
        </mesh>
        <mesh position={[0.9, 2.1, 0]} castShadow>
          <boxGeometry args={[1.9, 0.7, 0.08]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}
