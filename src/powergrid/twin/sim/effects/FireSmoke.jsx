import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Billboard } from '@react-three/drei'
import { useSimStore } from '../simStore'
import { getWorldCenter } from '../../Clickable'
import { getFireTexture, getSmokeTexture } from './textures'

function useTargetPosition(id) {
  const ref = useRef(new THREE.Vector3())
  useFrame(() => {
    getWorldCenter(id, ref.current)
  })
  return ref
}

function FirePlume({ id, intensity }) {
  const pos = useTargetPosition(id)
  const group = useRef(null)
  const lightRef = useRef(null)
  const tex = useMemo(() => getFireTexture(), [])

  useFrame(({ clock }) => {
    if (!group.current) return
    group.current.position.copy(pos.current)
    group.current.position.y += 1.4
    const flicker = 0.75 + Math.sin(clock.elapsedTime * 18) * 0.15 + Math.sin(clock.elapsedTime * 37) * 0.1
    group.current.scale.setScalar((0.8 + intensity * 1.3) * flicker)
    if (lightRef.current) lightRef.current.intensity = 4 * intensity * flicker
  })

  return (
    <group ref={group}>
      <Billboard>
        <mesh>
          <planeGeometry args={[2.2, 2.6]} />
          <meshBasicMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      </Billboard>
      <pointLight ref={lightRef} color={'#ff9a3c'} distance={14} decay={2} />
    </group>
  )
}

function SmokePuff({ id, intensity }) {
  const pos = useTargetPosition(id)
  const group = useRef(null)
  const tex = useMemo(() => getSmokeTexture(), [])
  const puffs = useMemo(() => Array.from({ length: 4 }, (_, i) => ({ offset: i * 0.7, seed: Math.random() * 10 })), [])

  useFrame(({ clock }) => {
    if (!group.current) return
    group.current.position.copy(pos.current)
    for (let i = 0; i < group.current.children.length; i++) {
      const mesh = group.current.children[i]
      const p = puffs[i]
      const t = (clock.elapsedTime * 0.35 + p.offset) % 2.8
      mesh.position.set(Math.sin(p.seed + t) * 0.4, 2 + t * 1.6, Math.cos(p.seed + t) * 0.4)
      const scale = (1 + t * 0.9) * intensity
      mesh.scale.setScalar(scale)
      mesh.material.opacity = Math.max(0, (1 - t / 2.8) * 0.6 * intensity)
    }
  })

  return (
    <group ref={group}>
      {puffs.map((p, i) => (
        <Billboard key={i}>
          <mesh>
            <planeGeometry args={[2.4, 2.4]} />
            <meshBasicMaterial map={tex} transparent depthWrite={false} opacity={0.4} />
          </mesh>
        </Billboard>
      ))}
    </group>
  )
}

export default function FireSmoke() {
  const fire = useSimStore((s) => s.effects.fire)
  const smoke = useSimStore((s) => s.effects.smoke)

  return (
    <group>
      {Object.entries(fire).map(([id, intensity]) => (
        <FirePlume key={id} id={id} intensity={intensity} />
      ))}
      {Object.entries(smoke).map(([id, intensity]) => (
        <SmokePuff key={id} id={id} intensity={intensity} />
      ))}
    </group>
  )
}
