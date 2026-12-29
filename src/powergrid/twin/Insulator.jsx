import { useMemo } from 'react'
import * as THREE from 'three'
import { insulatorGeometry } from './lib/insulatorProfile'
import { COLORS } from './materials'

const porcelainBrown = new THREE.Color('#5b4636')
const capGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.05, 8)

function Cap({ y }) {
  return (
    <mesh position={[0, y, 0]} castShadow>
      <primitive object={capGeo} attach="geometry" />
      <meshStandardMaterial color={COLORS.steelDark} roughness={0.5} metalness={0.8} />
    </mesh>
  )
}

// A hanging suspension-insulator string, e.g. tower cross-arm -> conductor.
export function SuspensionString({ from, height = 1.5, sheds = 10 }) {
  const geo = useMemo(() => insulatorGeometry({ height, sheds }), [height, sheds])
  return (
    <group position={from} rotation={[Math.PI, 0, 0]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshPhysicalMaterial color={porcelainBrown} roughness={0.35} clearcoat={0.6} clearcoatRoughness={0.3} />
      </mesh>
      <Cap y={0} />
      <Cap y={height} />
    </group>
  )
}

// A standing post-insulator, e.g. substation bus support / bushing / arrester base.
export function PostInsulator({ position = [0, 0, 0], height = 1.2, sheds = 7, color = porcelainBrown }) {
  const geo = useMemo(() => insulatorGeometry({ height, sheds, coreR: 0.06, shedR: 0.13 }), [height, sheds])
  return (
    <group position={position}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={0.6} clearcoatRoughness={0.3} />
      </mesh>
      <Cap y={height} />
    </group>
  )
}

export function suspensionBottom(from, height = 1.5) {
  return [from[0], from[1] - height, from[2]]
}
