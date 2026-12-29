import { useMemo } from 'react'
import * as THREE from 'three'
import { useSimStore } from '../simStore'
import { getWorldCenter } from '../../Clickable'

function boltGeometry(target) {
  const points = []
  const top = new THREE.Vector3(target.x + (Math.random() - 0.5) * 6, 130, target.z + (Math.random() - 0.5) * 6)
  const bottom = new THREE.Vector3(target.x, target.y + 22, target.z)
  const segments = 14
  for (let i = 0; i <= segments; i++) {
    const t = i / segments
    const p = new THREE.Vector3().lerpVectors(top, bottom, t)
    if (i > 0 && i < segments) {
      p.x += (Math.random() - 0.5) * 5 * (1 - t * 0.6)
      p.z += (Math.random() - 0.5) * 5 * (1 - t * 0.6)
    }
    points.push(p)
  }
  const curve = new THREE.CatmullRomCurve3(points)
  return new THREE.TubeGeometry(curve, 30, 0.18, 5, false)
}

export default function LightningEffect() {
  const lightning = useSimStore((s) => s.effects.lightning)

  const geo = useMemo(() => {
    if (!lightning) return null
    const pos = getWorldCenter(lightning.targetId) ?? new THREE.Vector3(0, 20, 0)
    return boltGeometry(pos)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightning?.at])

  if (!lightning || !geo) return null

  const points = geo.parameters.path.points
  const bottom = points[points.length - 1]

  return (
    <group>
      <mesh geometry={geo}>
        <meshBasicMaterial color={'#eaf3ff'} toneMapped={false} />
      </mesh>
      <pointLight position={[bottom.x, bottom.y, bottom.z]} color={'#dbe8ff'} intensity={40} distance={200} decay={2} />
    </group>
  )
}
