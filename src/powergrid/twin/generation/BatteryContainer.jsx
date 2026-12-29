import { usePbr, COLORS } from '../materials'

// BESS: a row of containerized lithium battery + inverter skids.
export default function BatteryContainer({ position = [0, 0, 0], rotationY = 0, count = 3 }) {
  const concrete = usePbr('concrete', { repeat: [2, 1] })

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <boxGeometry args={[count * 3 + 1, 0.12, 3]} />
        <meshStandardMaterial {...concrete} color={COLORS.concrete} roughness={0.9} />
      </mesh>
      {Array.from({ length: count }).map((_, i) => (
        <group key={i} position={[(i - (count - 1) / 2) * 3, 0, 0]}>
          <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.6, 2.4, 2.4]} />
            <meshStandardMaterial color={i % 2 ? '#1f6f4a' : '#1c5f8f'} roughness={0.5} metalness={0.35} />
          </mesh>
          <mesh position={[0, 2.15, 1.21]} castShadow>
            <boxGeometry args={[2.3, 0.5, 0.03]} />
            <meshStandardMaterial color={'#0e1013'} roughness={0.6} />
          </mesh>
          {[-0.9, -0.3, 0.3, 0.9].map((y, j) => (
            <mesh key={j} position={[0, 1.9 + y * 0.15, 1.21]} castShadow>
              <boxGeometry args={[0.15, 0.06, 0.02]} />
              <meshStandardMaterial color={j % 2 ? '#2ecf6e' : '#e0c23a'} roughness={0.3} emissive={j % 2 ? '#2ecf6e' : '#e0c23a'} emissiveIntensity={0.5} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}
