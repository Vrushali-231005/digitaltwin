import { useMemo } from 'react'
import * as THREE from 'three'
import { usePbr, COLORS } from '../materials'
import { PostInsulator } from '../Insulator'

const finGeo = new THREE.BoxGeometry(0.06, 1.9, 0.55)
const fanGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.18, 16)

export default function Transformer({ position = [0, 0, 0], tint = COLORS.transformerTank }) {
  const metal = usePbr('metal_plate', { repeat: [2, 1] })
  const concrete = usePbr('concrete', { repeat: [2, 2] })

  const fins = useMemo(() => {
    const arr = []
    for (let i = 0; i < 6; i++) arr.push(-1.4 + i * 0.56)
    return arr
  }, [])

  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]} receiveShadow castShadow>
        <boxGeometry args={[4, 0.4, 6.4]} />
        <meshStandardMaterial {...concrete} color={COLORS.concrete} roughness={0.95} />
      </mesh>

      <group position={[0, 0.4, 0]}>
        <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.1, 2.5, 5.4]} />
          <meshStandardMaterial {...metal} color={tint} roughness={0.55} metalness={0.7} />
        </mesh>

        {[-1.62, 1.62].map((x) =>
          fins.map((z, i) => (
            <mesh key={`${x}-${i}`} position={[x, 1.1, z]} geometry={finGeo} castShadow>
              <meshStandardMaterial color={COLORS.transformerTankAlt} roughness={0.4} metalness={0.75} />
            </mesh>
          )),
        )}

        {[-1.5, 0, 1.5].map((z, i) => (
          <mesh key={i} position={[-1.65, 0.55, z]} rotation={[0, 0, Math.PI / 2]} geometry={fanGeo} castShadow>
            <meshStandardMaterial color={COLORS.steelDark} roughness={0.5} metalness={0.6} />
          </mesh>
        ))}

        <mesh position={[0, 2.85, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 2.6, 16]} />
          <meshStandardMaterial color={tint} roughness={0.65} metalness={0.5} />
        </mesh>

        {[-1.6, 0, 1.6].map((z, i) => (
          <PostInsulator key={i} position={[0, 2.6, z]} height={1.3} sheds={6} />
        ))}

        <mesh position={[0, 2.65, -2.35]}>
          <boxGeometry args={[0.9, 0.6, 0.04]} />
          <meshStandardMaterial color={'#e9e4d5'} roughness={0.8} />
        </mesh>
      </group>
    </group>
  )
}
