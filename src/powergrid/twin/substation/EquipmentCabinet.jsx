import { usePbr, COLORS } from '../materials'

// Generic outdoor switchgear/control cabinet - reused (with different size
// and tint) for RTU, relay panels, harmonic filters, NGR, SVC/STATCOM,
// RMU, recloser/sectionalizer boxes and the fire-protection cache.
export default function EquipmentCabinet({
  position = [0, 0, 0],
  rotationY = 0,
  size = [1, 1.4, 0.7],
  color = COLORS.steelDark,
  vents = true,
}) {
  const concrete = usePbr('concrete', { repeat: [1, 1] })
  const [w, h, d] = size

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
        <boxGeometry args={[w + 0.2, 0.16, d + 0.2]} />
        <meshStandardMaterial {...concrete} color={COLORS.concrete} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.16 + h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.55} />
      </mesh>
      {vents &&
        [0.25, -0.05, -0.35].map((y, i) => (
          <mesh key={i} position={[w / 2 + 0.005, 0.16 + h / 2 + y, 0]} castShadow>
            <boxGeometry args={[0.01, 0.08, d * 0.7]} />
            <meshStandardMaterial color={'#15171a'} roughness={0.7} />
          </mesh>
        ))}
      <mesh position={[0, 0.16 + h * 0.55, d / 2 + 0.005]}>
        <boxGeometry args={[w * 0.5, h * 0.35, 0.02]} />
        <meshStandardMaterial color={'#d8dadd'} roughness={0.4} metalness={0.3} />
      </mesh>
    </group>
  )
}
