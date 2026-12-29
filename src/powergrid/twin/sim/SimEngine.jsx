import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSimStore, CAPACITY } from './simStore'

const TOTAL_CAPACITY = Object.values(CAPACITY).reduce((a, b) => a + b, 0)
const GEN_CAPACITY = CAPACITY.generator1 + CAPACITY.generator2 + CAPACITY.solar1

// Runs continuously inside the Canvas: drifts load with a fast day/night
// cycle, drifts solar output with passing cloud cover, balances frequency &
// voltage against generation/load (with light AGC/primary-response), and
// pushes each energized edge's loadFactor so the flow animation speeds up
// and brightens under heavier load - all independent of any scenario script.
export default function SimEngine() {
  const acc = useRef(0)
  const clockPhase = useRef(Math.random() * 1000)

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.1)
    acc.current += delta
    if (acc.current < 0.15) return
    const dt = acc.current
    acc.current = 0

    const s = useSimStore.getState()
    const speed = s.speed
    clockPhase.current += dt * speed

    const t = clockPhase.current

    // fast diurnal-ish demand cycle (~2 minutes per full day so it's visible)
    const dayCycle = 0.5 + 0.5 * Math.sin(t * 0.05 - 1.2)
    const evCycle = 0.4 + 0.6 * Math.max(0, Math.sin(t * 0.05 - 2.0))

    if (!s.equipment['residential-1'] || s.equipment['residential-1'].status !== 'shed') {
      s.setLoad('residential', { demand: THREE.MathUtils.clamp(0.25 + dayCycle * 0.55, 0.1, 1) })
    }
    s.setLoad('commercial', { demand: THREE.MathUtils.clamp(0.3 + dayCycle * 0.45, 0.15, 1) })
    s.setLoad('industrial', { demand: THREE.MathUtils.clamp(0.45 + Math.sin(t * 0.03) * 0.12, 0.2, 1) })
    s.setLoad('ev', { demand: THREE.MathUtils.clamp(0.15 + evCycle * 0.4, 0.05, 1) })

    // cloud-modulated solar
    const cloudiness = s.weather.cloudiness
    const solarBase = Math.max(0, Math.sin(t * 0.04) * 0.5 + 0.5)
    if (s.sources.solar1.online && s.sources.solar1.status === 'normal') {
      s.setSource('solar1', { output: THREE.MathUtils.clamp(solarBase * (1 - cloudiness * 0.85), 0.02, 1) })
    }

    // aggregate generation vs load
    const genMW =
      (s.sources.generator1.online ? s.sources.generator1.output * s.sources.generator1.capacity : 0) +
      (s.sources.generator2.online ? s.sources.generator2.output * s.sources.generator2.capacity : 0) +
      (s.sources.solar1.online ? s.sources.solar1.output * s.sources.solar1.capacity : 0) +
      Math.max(0, s.sources.bess1.output) * s.sources.bess1.capacity

    const loadMW = s.loads.residential.demand * s.loads.residential.capacity +
      s.loads.commercial.demand * s.loads.commercial.capacity +
      s.loads.industrial.demand * s.loads.industrial.capacity +
      s.loads.ev.demand * s.loads.ev.capacity

    const imbalance = genMW - loadMW
    const targetFreq = THREE.MathUtils.clamp(50 + imbalance * 0.025, 47.5, 52)
    const nextFreq = THREE.MathUtils.damp(s.metrics.frequency, targetFreq, 0.6, dt)

    // AGC: gently trim the two thermal units to hold generation near load
    // so the grid settles back to ~50 Hz on its own after a disturbance.
    const trim = THREE.MathUtils.clamp(-imbalance * 0.0007 * dt * 10, -0.02, 0.02)
    if (s.sources.generator1.online && s.sources.generator1.status === 'normal') {
      s.setSource('generator1', { output: THREE.MathUtils.clamp(s.sources.generator1.output + trim, 0.12, 1) })
    }
    if (s.sources.generator2.online && s.sources.generator2.status === 'normal') {
      s.setSource('generator2', { output: THREE.MathUtils.clamp(s.sources.generator2.output + trim, 0.12, 1) })
    }

    // light primary-frequency response: BESS + online generators trim output
    if (nextFreq < 49.85 && s.sources.bess1.online && s.sources.bess1.status === 'normal') {
      s.setSource('bess1', { output: Math.min(1, s.sources.bess1.output + 0.08), soc: Math.max(0.05, s.sources.bess1.soc - 0.004) })
    } else if (nextFreq > 50.15 && s.sources.bess1.output > 0) {
      s.setSource('bess1', { output: Math.max(0, s.sources.bess1.output - 0.05) })
    } else if (Math.abs(nextFreq - 50) < 0.05 && s.sources.bess1.output > 0 && s.sources.bess1.soc < 0.9) {
      s.setSource('bess1', { output: Math.max(0, s.sources.bess1.output - 0.03), soc: Math.min(0.95, s.sources.bess1.soc + 0.001) })
    }

    const loadRatio = TOTAL_CAPACITY > 0 ? loadMW / TOTAL_CAPACITY : 0.5
    const targetVoltage = THREE.MathUtils.clamp(1.0 - (loadRatio - 0.45) * 0.12, 0.9, 1.08)
    const nextVoltage = THREE.MathUtils.damp(s.metrics.voltage, targetVoltage, 0.5, dt)

    s.setMetrics({
      frequency: Math.round(nextFreq * 100) / 100,
      voltage: Math.round(nextVoltage * 1000) / 1000,
      totalGeneration: Math.round(genMW * 10) / 10,
      totalLoad: Math.round(loadMW * 10) / 10,
      importExport: Math.round((genMW - loadMW) * 10) / 10,
      lineLoading: THREE.MathUtils.clamp(loadMW / GEN_CAPACITY, 0, 1.3),
    })

    // reflect loading onto whichever edges are still energized
    const overall = THREE.MathUtils.clamp(loadMW / TOTAL_CAPACITY + 0.15, 0.15, 1)
    for (const [id, edge] of Object.entries(s.edges)) {
      if (!edge.energized) continue
      const jitter = 1 + Math.sin(t * 0.7 + id.length) * 0.05
      s.setEdge(id, { loadFactor: THREE.MathUtils.clamp(overall * jitter, 0.1, 1.1) })
    }

    s.tick(dt)
  })

  return null
}
