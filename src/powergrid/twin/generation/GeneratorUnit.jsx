import { usePbr, COLORS } from '../materials'

// A synchronous generator set: a horizontal alternator body on a plinth
// with an end-mounted cooling fan housing and terminal box.
export default function GeneratorUnit({ position = [0, 0, 0], rotationY = 0 }) {
  const concrete = usePbr('concrete', { repeat: [2, 1] })

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
        <boxGeometry args={[5, 0.3, 2.2]} />
        <meshStandardMaterial {...concrete} color={COLORS.concrete} roughness={0.95} />
      </mesh>
      <mesh position={[0, 1.15, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.85, 0.85, 3.6, 20]} />
        <meshStandardMaterial color={'#3a4148'} roughness={0.45} metalness={0.6} />
      </mesh>
      <mesh position={[2.05, 1.15, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.6, 0.6, 0.5, 16]} />
        <meshStandardMaterial color={COLORS.steelDark} roughness={0.5} metalness={0.5} />
      </mesh>
      <mesh position={[-2.1, 1.15, 0]} castShadow>
        <boxGeometry args={[0.5, 0.7, 1]} />
        <meshStandardMaterial color={'#20242a'} roughness={0.4} metalness={0.4} />
      </mesh>
      {[-1, -0.3, 0.4, 1.1].map((x, i) => (
        <mesh key={i} position={[x, 1.7, 0]} castShadow>
          <boxGeometry args={[0.08, 0.35, 1.7]} />
          <meshStandardMaterial color={'#2b3036'} roughness={0.6} />
        </mesh>
      ))}
    </group>
  )
}
