import * as THREE from 'three'
import { COLORS } from '../materials'
import { PostInsulator } from '../Insulator'

const ringGeo = new THREE.TorusGeometry(0.22, 0.05, 10, 20)
const domeGeo = new THREE.SphereGeometry(0.22, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2)

// Current Transformer: senses line current for metering/protection relays.
export function CT({ position = [0, 0, 0], height = 1.6 }) {
  return (
    <group position={position}>
      <PostInsulator height={height} sheds={7} />
      <mesh position={[0, height * 0.62, 0]} geometry={ringGeo} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <meshStandardMaterial color={COLORS.steelDark} roughness={0.4} metalness={0.7} />
      </mesh>
    </group>
  )
}

// Potential (Voltage) Transformer: steps line voltage down for metering/relays.
export function PT({ position = [0, 0, 0], height = 1.7 }) {
  return (
    <group position={position}>
      <PostInsulator height={height} sheds={7} />
      <mesh position={[0, height + 0.02, 0]} geometry={domeGeo} castShadow>
        <meshStandardMaterial color={COLORS.steelDark} roughness={0.35} metalness={0.6} />
      </mesh>
    </group>
  )
}
