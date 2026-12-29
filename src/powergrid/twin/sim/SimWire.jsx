import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { catenaryCurve } from '../lib/catenary'
import { useSimStore } from './simStore'
import './FlowMaterial'

const DEFAULT_EDGE = { energized: true, flowDir: 1, loadFactor: 0.5 }

// Same catenary tube as Wire, but shaded with the animated flow material and
// bound to a named edge in the sim store so faults/scenarios can kill the
// flow (or reverse/speed it up) on exactly this conductor.
export default function SimWire({ a, b, sag = 0.3, radius = 0.05, edgeId, baseColor = '#3a3a3d', flowColor = '#6fe0ff' }) {
  const geo = useMemo(() => {
    const curve = catenaryCurve(a, b, sag, 14)
    return new THREE.TubeGeometry(curve, 18, radius, 8, false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [a[0], a[1], a[2], b[0], b[1], b[2], sag, radius])

  const matRef = useRef(null)
  const color = useMemo(() => new THREE.Color(baseColor), [baseColor])
  const flow = useMemo(() => new THREE.Color(flowColor), [flowColor])

  useFrame((_, delta) => {
    const m = matRef.current
    if (!m) return
    m.uTime += delta
    const edge = useSimStore.getState().edges[edgeId] ?? DEFAULT_EDGE
    m.uEnergized = THREE.MathUtils.damp(m.uEnergized, edge.energized ? 1 : 0, 6, delta)
    m.uDirection = edge.flowDir ?? 1
    m.uIntensity = 0.35 + (edge.loadFactor ?? 0.5) * 1.1
    m.uSpeed = 0.7 + (edge.loadFactor ?? 0.5) * 2.2
  })

  return (
    <mesh geometry={geo} castShadow receiveShadow>
      {/* eslint-disable-next-line react/no-unknown-property */}
      <flowMaterial ref={matRef} uColor={color} uFlowColor={flow} />
    </mesh>
  )
}
