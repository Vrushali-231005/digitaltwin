import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSimStore } from '../simStore'
import { getWorldCenter } from '../../Clickable'

const BASE = new THREE.Vector3(75, 9, 140)
const ROTOR_ARMS = [
  [0.28, 0, 0.28],
  [0.28, 0, -0.28],
  [-0.28, 0, 0.28],
  [-0.28, 0, -0.28],
]

function DroneBody({ targetId }) {
  const group = useRef(null)
  const spot = useRef(null)
  const startRef = useRef(null)
  const target = useMemo(() => {
    const v = getWorldCenter(targetId) ?? new THREE.Vector3(0, 6, 90)
    v.y += 6
    return v
  }, [targetId])

  useFrame(({ clock }) => {
    if (startRef.current == null) startRef.current = clock.elapsedTime
    const t = clock.elapsedTime - startRef.current
    if (!group.current) return

    let pos
    if (t < 3) {
      pos = new THREE.Vector3().lerpVectors(BASE, target, THREE.MathUtils.smoothstep(t / 3, 0, 1))
    } else if (t < 5) {
      pos = target.clone()
      pos.y += Math.sin((t - 3) * 4) * 0.15
    } else if (t < 8) {
      pos = new THREE.Vector3().lerpVectors(target, BASE, THREE.MathUtils.smoothstep((t - 5) / 3, 0, 1))
    } else {
      pos = BASE.clone()
    }
    group.current.position.copy(pos)
    group.current.rotation.y = clock.elapsedTime * 0.6
    for (const child of group.current.children) {
      if (child.userData.rotor) child.rotation.y += 1.4
    }
    if (spot.current) spot.current.intensity = t >= 3 && t < 5 ? 6 : 0
  })

  return (
    <group ref={group}>
      <mesh castShadow>
        <boxGeometry args={[0.32, 0.1, 0.32]} />
        <meshStandardMaterial color={'#20242a'} roughness={0.4} metalness={0.5} />
      </mesh>
      {ROTOR_ARMS.map((p, i) => (
        <group key={i} position={p} userData={{ rotor: true }}>
          <mesh castShadow>
            <cylinderGeometry args={[0.13, 0.13, 0.015, 10]} />
            <meshStandardMaterial color={'#111214'} transparent opacity={0.6} />
          </mesh>
        </group>
      ))}
      <spotLight ref={spot} position={[0, -0.2, 0]} target-position={[0, -6, 0]} angle={0.5} penumbra={0.6} color={'#bfe8ff'} intensity={0} distance={12} />
    </group>
  )
}

export default function DroneProp() {
  const drone = useSimStore((s) => s.effects.drone)
  if (!drone?.active) return null
  return <DroneBody key={drone.targetId} targetId={drone.targetId} />
}
