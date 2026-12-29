import { useMemo } from 'react'
import * as THREE from 'three'
import { catenaryCurve } from './lib/catenary'
import { COLORS } from './materials'

export default function Wire({ a, b, sag = 0.3, radius = 0.045, color = COLORS.conductor }) {
  const geo = useMemo(() => {
    const curve = catenaryCurve(a, b, sag, 14)
    return new THREE.TubeGeometry(curve, 18, radius, 8, false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [a[0], a[1], a[2], b[0], b[1], b[2], sag, radius])

  return (
    <mesh geometry={geo} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={0.55} metalness={0.75} />
    </mesh>
  )
}
