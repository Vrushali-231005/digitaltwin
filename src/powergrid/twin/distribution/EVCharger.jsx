import { usePbr, COLORS } from '../materials'

// A DC fast-charging station: a charger cabinet with a cable/nozzle beside
// a parking bay.
export default function EVCharger({ position = [0, 0, 0], rotationY = 0 }) {
  const concrete = usePbr('concrete', { repeat: [1, 1] })

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[3.4, 0.1, 5]} />
        <meshStandardMaterial color={'#2b2f34'} roughness={0.9} />
      </mesh>
      <mesh position={[-1.3, 0.1, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.6, 0.15, 5]} />
        <meshStandardMaterial {...concrete} color={COLORS.concrete} roughness={0.9} />
      </mesh>
      <mesh position={[-1.3, 1, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 1.9, 0.4]} />
        <meshStandardMaterial color={'#eef1f2'} roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[-1.3, 1.6, 0.21]}>
        <boxGeometry args={[0.3, 0.4, 0.02]} />
        <meshStandardMaterial color={'#1fae5c'} emissive={'#1fae5c'} emissiveIntensity={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[-1.05, 0.85, 0.35]} rotation={[0, 0, 0.6]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.9, 6]} />
        <meshStandardMaterial color={'#111214'} roughness={0.6} />
      </mesh>
    </group>
  )
}
