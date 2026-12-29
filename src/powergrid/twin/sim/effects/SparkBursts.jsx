import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSimStore } from '../simStore'

const COUNT = 26

function SparkBurst({ position }) {
  const ref = useRef(null)
  const start = useRef(performance.now())
  const velocities = useMemo(() => {
    const arr = []
    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2
      const speed = 1.5 + Math.random() * 3
      arr.push([Math.cos(theta) * speed, 2 + Math.random() * 4, Math.sin(theta) * speed])
    }
    return arr
  }, [])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(COUNT * 3), 3))
    return g
  }, [])

  useFrame(() => {
    const t = (performance.now() - start.current) / 900
    if (!ref.current) return
    const arr = ref.current.geometry.attributes.position.array
    for (let i = 0; i < COUNT; i++) {
      const [vx, vy, vz] = velocities[i]
      arr[i * 3] = vx * t
      arr[i * 3 + 1] = vy * t - 4.5 * t * t
      arr[i * 3 + 2] = vz * t
    }
    ref.current.geometry.attributes.position.needsUpdate = true
    ref.current.material.opacity = Math.max(0, 1 - t)
  })

  return (
    <points ref={ref} position={position} geometry={geo}>
      <pointsMaterial color={'#ffd77a'} size={0.09} transparent opacity={1} depthWrite={false} sizeAttenuation />
    </points>
  )
}

export default function SparkBursts() {
  const sparks = useSimStore((s) => s.effects.sparks)
  return (
    <group>
      {sparks.map((s) => (
        <SparkBurst key={s.id} position={s.position} />
      ))}
    </group>
  )
}
