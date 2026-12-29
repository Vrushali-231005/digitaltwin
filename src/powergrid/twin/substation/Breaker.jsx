import { usePbr, COLORS } from '../materials'
import { PostInsulator } from '../Insulator'

export default function Breaker({ position = [0, 0, 0] }) {
  const concrete = usePbr('concrete', { repeat: [1, 1] })

  return (
    <group position={position}>
      <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.2, 0.3, 1.2]} />
        <meshStandardMaterial {...concrete} color={COLORS.concrete} roughness={0.95} />
      </mesh>

      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.9, 0.9]} />
        <meshStandardMaterial color={COLORS.steelDark} roughness={0.5} metalness={0.7} />
      </mesh>

      {[-1, 0, 1].map((x, i) => (
        <group key={i} position={[x, 1.2, 0]}>
          <PostInsulator height={1.8} sheds={9} />
          <mesh position={[0, 1.85, 0]} castShadow>
            <boxGeometry args={[0.3, 0.15, 0.3]} />
            <meshStandardMaterial color={COLORS.galvanized} roughness={0.4} metalness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
