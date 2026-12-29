import { useMemo } from 'react'
import { strut, merge } from '../lib/geometryHelpers'
import { usePbr, COLORS } from '../materials'
import { PostInsulator } from '../Insulator'
import Wire from '../Wire'
import Clickable from '../Clickable'

export const BUS_Y = 10
const PHASE_Z = [-4, 0, 4]
export const BUS_WIRE_Y = BUS_Y + 1.1

function Column({ x, z0, z1 }) {
  const geo = useMemo(() => {
    const parts = []
    const zc = (z0 + z1) / 2
    const baseHalfX = 0.9
    const baseHalfZ = (z1 - z0) / 2 + 0.7
    const topFrac = 0.3
    const panels = 6

    const hw = (t, base) => base * (1 - (1 - topFrac) * t)
    const corner = (t, sx, sz) => [x + sx * hw(t, baseHalfX), t * BUS_Y, zc + sz * hw(t, baseHalfZ)]

    for (let i = 0; i < panels; i++) {
      const t0 = i / panels
      const t1 = (i + 1) / panels
      const signs = [
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ]
      for (const [sx, sz] of signs) parts.push(strut(corner(t0, sx, sz), corner(t1, sx, sz), 0.1))
      parts.push(strut(corner(t1, 1, 1), corner(t1, 1, -1), 0.06))
      parts.push(strut(corner(t1, 1, -1), corner(t1, -1, -1), 0.06))
      parts.push(strut(corner(t1, -1, -1), corner(t1, -1, 1), 0.06))
      parts.push(strut(corner(t1, -1, 1), corner(t1, 1, 1), 0.06))
      parts.push(strut(corner(t0, 1, -1), corner(t1, 1, 1), 0.05))
      parts.push(strut(corner(t0, 1, 1), corner(t1, 1, -1), 0.05))
      parts.push(strut(corner(t0, -1, -1), corner(t1, -1, 1), 0.05))
      parts.push(strut(corner(t0, -1, 1), corner(t1, -1, -1), 0.05))
      parts.push(strut(corner(t0, -1, 1), corner(t1, 1, 1), 0.05))
      parts.push(strut(corner(t0, 1, 1), corner(t1, -1, 1), 0.05))
      parts.push(strut(corner(t0, -1, -1), corner(t1, 1, -1), 0.05))
      parts.push(strut(corner(t0, 1, -1), corner(t1, -1, -1), 0.05))
    }
    return merge(parts)
  }, [x, z0, z1])

  const metal = usePbr('metal_plate', { repeat: [2, 3] })

  return (
    <mesh geometry={geo} castShadow receiveShadow>
      <meshStandardMaterial {...metal} color={COLORS.galvanized} roughness={0.7} metalness={0.85} />
    </mesh>
  )
}

export function busTapPoint(x, z, phaseIndex) {
  return [x, BUS_WIRE_Y, z + PHASE_Z[phaseIndex]]
}

// A full-width busbar row: a lattice steel column at every bay position,
// carrying three parallel phase tubes strung continuously across all of them.
export default function BusRow({ id, label, xs, z }) {
  const zSpan = [z + PHASE_Z[0] - 1, z + PHASE_Z[2] + 1]

  return (
    <Clickable id={id} catalogId="busbar" label={label}>
      <group>
        {xs.map((x) => (
          <Column key={x} x={x} z0={zSpan[0]} z1={zSpan[1]} />
        ))}
        {PHASE_Z.map((dz, pi) => (
          <group key={pi}>
            {xs.map((x) => (
              <PostInsulator key={x} position={[x, BUS_Y, z + dz]} height={1.1} sheds={7} />
            ))}
            {xs.slice(0, -1).map((x, idx) => (
              <Wire
                key={idx}
                a={[x, BUS_WIRE_Y, z + dz]}
                b={[xs[idx + 1], BUS_WIRE_Y, z + dz]}
                sag={0.3}
                radius={0.06}
                color={COLORS.galvanized}
              />
            ))}
          </group>
        ))}
      </group>
    </Clickable>
  )
}
