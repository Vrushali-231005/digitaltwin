import { useMemo } from 'react'
import * as THREE from 'three'
import { COLORS } from '../materials'

export default function YardLight({ position = [0, 0, 0], height = 11, withLight = false }) {
  const poleGeo = useMemo(() => new THREE.CylinderGeometry(0.09, 0.15, height, 10), [height])

  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} geometry={poleGeo} castShadow receiveShadow>
        <meshStandardMaterial color={COLORS.galvanized} roughness={0.55} metalness={0.8} />
      </mesh>

      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2
        return (
          <group key={i} position={[0, height, 0]} rotation={[0, a, 0]}>
            <mesh position={[0.55, -0.05, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.03, 0.03, 1.1, 6]} />
              <meshStandardMaterial color={COLORS.steelDark} roughness={0.5} metalness={0.7} />
            </mesh>
            <mesh position={[1.05, -0.12, 0]} castShadow>
              <boxGeometry args={[0.5, 0.14, 0.28]} />
              <meshStandardMaterial color={'#20242a'} roughness={0.4} metalness={0.5} emissive={'#fff3d0'} emissiveIntensity={withLight ? 0.6 : 0.05} />
            </mesh>
          </group>
        )
      })}

      {withLight && <pointLight position={[0, height - 0.1, 0]} intensity={8} distance={45} decay={2} color={'#ffedc2'} />}
    </group>
  )
}
