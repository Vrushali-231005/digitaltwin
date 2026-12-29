import { usePbr, COLORS } from '../materials'

const VARIANTS = {
  residential: { size: [6, 3.2, 5.5], wallColor: '#c9b79a', roofColor: '#7a3b32' },
  commercial: { size: [10, 4.5, 8], wallColor: '#bcc4cc', roofColor: '#454b52' },
  industrial: { size: [14, 6, 11], wallColor: '#8a939c', roofColor: '#3a3f45' },
}

// A simple consumer building (house / shop / factory shed) with a wall-
// mounted smart meter box, used to represent the three load categories.
export default function LoadBuilding({ position = [0, 0, 0], rotationY = 0, kind = 'residential' }) {
  const wall = usePbr('concrete_panels', { repeat: [2, 1] })
  const v = VARIANTS[kind]
  const [w, h, d] = v.size

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial {...wall} color={v.wallColor} roughness={0.85} />
      </mesh>
      <mesh position={[0, h + 0.2, 0]} castShadow>
        <boxGeometry args={[w + 0.6, 0.4, d + 0.6]} />
        <meshStandardMaterial color={v.roofColor} roughness={0.7} />
      </mesh>
      <mesh position={[w / 2 + 0.03, 1, d / 2 - 0.6]}>
        <boxGeometry args={[0.02, 0.3, 0.22]} />
        <meshStandardMaterial color={'#1b1d20'} roughness={0.4} metalness={0.3} />
      </mesh>
    </group>
  )
}
