import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSimStore } from '../simStore'
import { getRainTexture } from './textures'

const COUNT = 900
const SPAN = 260
const HEIGHT = 90
const CENTER = [0, 0, 90]

export default function WeatherEffects() {
  const ref = useRef(null)
  const tex = useMemo(() => getRainTexture(), [])

  const geo = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = CENTER[0] + (Math.random() - 0.5) * SPAN
      positions[i * 3 + 1] = Math.random() * HEIGHT
      positions[i * 3 + 2] = CENTER[2] + (Math.random() - 0.5) * SPAN
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return g
  }, [])

  useFrame((_, delta) => {
    const weather = useSimStore.getState().weather
    const active = weather.type === 'rain' || weather.type === 'storm'
    if (!ref.current) return
    ref.current.visible = active
    if (!active) return

    const speed = (weather.type === 'storm' ? 55 : 30) * delta
    const wind = (weather.windSpeed ?? 10) * 0.02 * delta
    const arr = ref.current.geometry.attributes.position.array
    for (let i = 0; i < COUNT; i++) {
      arr[i * 3 + 1] -= speed
      arr[i * 3] += wind
      if (arr[i * 3 + 1] < 0) {
        arr[i * 3 + 1] = HEIGHT
        arr[i * 3] = CENTER[0] + (Math.random() - 0.5) * SPAN
        arr[i * 3 + 2] = CENTER[2] + (Math.random() - 0.5) * SPAN
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref} geometry={geo} visible={false}>
      <pointsMaterial map={tex} color={'#bcd6ff'} size={1.6} transparent opacity={0.55} depthWrite={false} sizeAttenuation />
    </points>
  )
}
