import { useMemo } from 'react';
import { CONTAINERS } from '../../data/layout';
import { containerTexture } from '../../utils/textures';

const DIMS = [2.44, 2.6, 6.06]; // width, height, length (20ft container)

function ShippingContainer({ x, z, rotationDeg, color }) {
  const tex = useMemo(() => containerTexture(color), [color]);

  return (
    <group position={[x, DIMS[1] / 2, z]} rotation={[0, (rotationDeg * Math.PI) / 180, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[DIMS[2], DIMS[1], DIMS[0]]} />
        <meshStandardMaterial map={tex} roughness={0.65} metalness={0.35} />
      </mesh>
      {/* door end details */}
      <mesh position={[DIMS[2] / 2 + 0.01, 0, 0]}>
        <boxGeometry args={[0.02, DIMS[1] * 0.92, DIMS[0] * 0.92]} />
        <meshStandardMaterial color="#10151c" roughness={0.5} metalness={0.6} />
      </mesh>
      {/* door bars */}
      {[-0.5, 0.5].map((o) => (
        <mesh key={o} position={[DIMS[2] / 2 + 0.03, 0, o * DIMS[0] * 0.4]}>
          <boxGeometry args={[0.04, DIMS[1] * 0.85, 0.06]} />
          <meshStandardMaterial color="#1a1e24" roughness={0.4} metalness={0.7} />
        </mesh>
      ))}
      {/* corrugated ribs along bottom rail */}
      <mesh position={[0, -DIMS[1] / 2 + 0.08, 0]}>
        <boxGeometry args={[DIMS[2], 0.16, DIMS[0] + 0.05]} />
        <meshStandardMaterial color="#12161c" roughness={0.6} metalness={0.5} />
      </mesh>
    </group>
  );
}

export default function ContainerYard() {
  return (
    <group>
      {CONTAINERS.map(([x, z, rot, color], i) => (
        <ShippingContainer key={i} x={x} z={z} rotationDeg={rot} color={color} />
      ))}
    </group>
  );
}
