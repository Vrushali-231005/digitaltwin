import { localAttachPoints, worldPoint } from './lib/towerLayout'
import SimWire from './sim/SimWire'
import Clickable from './Clickable'

const PHASES = ['phaseA', 'phaseB', 'phaseC']

// Draws the sagging phase + shield conductors strung between a sequence of
// towers/dead-ends. `spans` is an array of {position, rotationY, config}.
export default function PowerLine({ spans }) {
  const phaseSegments = []
  const shieldSegments = []

  for (let i = 0; i < spans.length - 1; i++) {
    const t0 = spans[i]
    const t1 = spans[i + 1]
    const a0 = localAttachPoints(t0.config)
    const a1 = localAttachPoints(t1.config)
    const dx = t1.position[0] - t0.position[0]
    const dz = t1.position[2] - t0.position[2]
    const span = Math.hypot(dx, dz)
    const sag = Math.max(1.2, span * 0.035)

    for (const phase of PHASES) {
      phaseSegments.push({
        key: `${i}-${phase}`,
        a: worldPoint(a0[phase], t0.position, t0.rotationY),
        b: worldPoint(a1[phase], t1.position, t1.rotationY),
        sag,
        radius: 0.055,
      })
    }
    shieldSegments.push({
      key: `${i}-shield`,
      a: worldPoint(a0.shield, t0.position, t0.rotationY),
      b: worldPoint(a1.shield, t1.position, t1.rotationY),
      sag: sag * 0.9,
      radius: 0.025,
    })
  }

  return (
    <group>
      <Clickable id="transmission-line-1" catalogId="transmission-line" label="220kV Transmission Line">
        <group>
          {phaseSegments.map((s) => (
            <SimWire key={s.key} a={s.a} b={s.b} sag={s.sag} radius={s.radius} edgeId="line-1" flowColor="#6fe0ff" />
          ))}
        </group>
      </Clickable>
      <Clickable id="opgw-1" catalogId="optical-ground-wire" label="Optical Ground Wire (shield)">
        <group>
          {shieldSegments.map((s) => (
            <SimWire key={s.key} a={s.a} b={s.b} sag={s.sag} radius={s.radius} edgeId="opgw-1" flowColor="#ffd76f" />
          ))}
        </group>
      </Clickable>
    </group>
  )
}
