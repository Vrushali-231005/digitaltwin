import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSimStore } from '../simStore'
import { getWorldCenter } from '../../Clickable'
import { ROAD_START } from '../../layout'

const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 12)

function TruckBody({ targetId }) {
  const group = useRef(null)
  const startRef = useRef(null)
  const start = useMemo(() => new THREE.Vector3(ROAD_START.x, 0, ROAD_START.z), [])
  const target = useMemo(() => {
    const v = getWorldCenter(targetId) ?? new THREE.Vector3(120, 0, 90)
    v.y = 0
    return v
  }, [targetId])

  useFrame(({ clock }) => {
    if (startRef.current == null) startRef.current = clock.elapsedTime
    const t = clock.elapsedTime - startRef.current
    if (!group.current) return
    const f = THREE.MathUtils.clamp(t / 4.2, 0, 1)
    const pos = new THREE.Vector3().lerpVectors(start, target, THREE.MathUtils.smoothstep(f, 0, 1))
    group.current.position.set(pos.x, 0.55, pos.z)
    const dir = new THREE.Vector3().subVectors(target, start)
    group.current.rotation.y = Math.atan2(dir.x, dir.z)
  })

  return (
    <group ref={group}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.2, 1.1, 4.6]} />
        <meshStandardMaterial color={'#c94b2b'} roughness={0.55} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.15, 2.0]} castShadow>
        <boxGeometry args={[2.0, 0.8, 0.6]} />
        <meshStandardMaterial color={'#e7e9ea'} roughness={0.4} metalness={0.2} />
      </mesh>
      {[
        [1.05, -0.55, 1.6],
        [-1.05, -0.55, 1.6],
        [1.05, -0.55, -1.6],
        [-1.05, -0.55, -1.6],
      ].map((p, i) => (
        <mesh key={i} position={p} rotation={[0, 0, Math.PI / 2]} geometry={wheelGeo} castShadow>
          <meshStandardMaterial color={'#15171a'} roughness={0.8} />
        </mesh>
      ))}
      <pointLight position={[0, 1.2, 0]} color={'#ffcf6b'} intensity={2} distance={8} />
    </group>
  )
}

export default function TruckProp() {
  const truck = useSimStore((s) => s.effects.truck)
  if (!truck?.active) return null
  return <TruckBody key={truck.targetId} targetId={truck.targetId} />
}
