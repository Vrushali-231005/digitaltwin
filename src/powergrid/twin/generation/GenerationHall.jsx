import { usePbr, COLORS } from '../materials'

// The generation-plant building: a large industrial shed housing the
// alternators, with a vented ridge roof and roll-up doors.
export default function GenerationHall({ position = [0, 0, 0], rotationY = 0 }) {
  const wall = usePbr('metal_plate', { repeat: [4, 1.4] })
  const concrete = usePbr('concrete', { repeat: [3, 3] })

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[26, 0.16, 16]} />
        <meshStandardMaterial {...concrete} color={COLORS.concrete} roughness={0.9} />
      </mesh>

      <mesh position={[0, 4.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[25, 9, 15]} />
        <meshStandardMaterial {...wall} color={'#7c8792'} roughness={0.6} metalness={0.4} />
      </mesh>

      <mesh position={[0, 9.6, 0]} rotation={[0, 0, 0]} castShadow>
        <boxGeometry args={[25.6, 0.3, 15.6]} />
        <meshStandardMaterial color={COLORS.roof} roughness={0.7} />
      </mesh>
      <mesh position={[0, 10.3, 0]} castShadow>
        <boxGeometry args={[25.6, 1, 1.6]} />
        <meshStandardMaterial color={'#454b52'} roughness={0.6} metalness={0.3} />
      </mesh>

      {[-6, 6].map((x, i) => (
        <mesh key={i} position={[x, 3, 7.51]} castShadow>
          <boxGeometry args={[5, 6, 0.1]} />
          <meshStandardMaterial color={'#2b2f34'} roughness={0.6} metalness={0.4} />
        </mesh>
      ))}

      {[-10, -3, 4, 11].map((x, i) => (
        <mesh key={i} position={[x, 5.5, 7.51]} castShadow>
          <boxGeometry args={[1.6, 1.6, 0.06]} />
          <meshStandardMaterial color={COLORS.glass} roughness={0.15} metalness={0.2} emissive={'#294452'} emissiveIntensity={0.2} />
        </mesh>
      ))}
    </group>
  )
}
