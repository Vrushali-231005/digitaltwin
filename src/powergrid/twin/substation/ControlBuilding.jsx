import { usePbr, COLORS } from '../materials'

export default function ControlBuilding({ position = [0, 0, 0], rotationY = 0 }) {
  const wall = usePbr('concrete_panels', { repeat: [3, 1.2] })
  const concrete = usePbr('concrete', { repeat: [2, 2] })

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[9.4, 0.1, 6.4]} />
        <meshStandardMaterial {...concrete} color={COLORS.concrete} roughness={0.9} />
      </mesh>

      <mesh position={[0, 1.7, 0]} castShadow receiveShadow>
        <boxGeometry args={[9, 3.2, 6]} />
        <meshStandardMaterial {...wall} color={COLORS.buildingWall} roughness={0.85} />
      </mesh>

      <mesh position={[0, 3.42, 0]} castShadow>
        <boxGeometry args={[9.6, 0.28, 6.6]} />
        <meshStandardMaterial color={COLORS.roof} roughness={0.7} />
      </mesh>

      <mesh position={[-2, 1.2, 3.01]} castShadow>
        <boxGeometry args={[1.3, 2.2, 0.08]} />
        <meshStandardMaterial color={'#2b2521'} roughness={0.6} />
      </mesh>

      {[1.1, 3.1].map((x, i) => (
        <mesh key={i} position={[x, 1.9, 3.01]} castShadow>
          <boxGeometry args={[1.4, 1.1, 0.06]} />
          <meshStandardMaterial color={COLORS.glass} roughness={0.15} metalness={0.2} emissive={'#294452'} emissiveIntensity={0.25} />
        </mesh>
      ))}

      <mesh position={[3.8, 0.9, -1.5]} castShadow>
        <boxGeometry args={[1.1, 1.1, 0.9]} />
        <meshStandardMaterial color={COLORS.steelDark} roughness={0.5} metalness={0.6} />
      </mesh>
    </group>
  )
}
