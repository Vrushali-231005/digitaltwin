import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { useSimStore } from './simStore'
import { objectRefs, getWorldCenter } from '../Clickable'

const STATUS_STYLE = {
  normal: { color: '#22c55e', label: 'OK', pulse: false },
  warning: { color: '#f5a623', label: 'WARN', pulse: true },
  fault: { color: '#ef4444', label: 'FAULT', pulse: true },
  tripped: { color: '#ef4444', label: 'TRIPPED', pulse: true },
  isolated: { color: '#94a3b8', label: 'ISOLATED', pulse: false },
  'locked-out': { color: '#b91c1c', label: 'LOCKED OUT', pulse: true },
  maintenance: { color: '#38bdf8', label: 'MAINTENANCE', pulse: false },
  shed: { color: '#a78bfa', label: 'SHED', pulse: false },
}

function Badge({ id, status, health }) {
  const group = useRef(null)

  useFrame(() => {
    if (!group.current) return
    const center = getWorldCenter(id, group.current.position)
    if (center) group.current.position.y += 3.2
  })

  const style = STATUS_STYLE[status] ?? STATUS_STYLE.normal

  return (
    <group ref={group}>
      <Html center distanceFactor={40} zIndexRange={[10, 0]}>
        <div
          className={`flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm ${style.pulse ? 'animate-pulse' : ''}`}
          style={{ background: 'rgba(10,10,12,0.72)', borderColor: style.color, color: style.color }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: style.color }} />
          {status === 'normal' ? `${Math.round(health)}%` : style.label}
        </div>
      </Html>
    </group>
  )
}

export default function EquipmentStatusOverlay() {
  const equipment = useSimStore((s) => s.equipment)
  const arOverlay = useSimStore((s) => s.arOverlay)

  const entries = Object.entries(equipment).filter(([id, e]) => (arOverlay || e.status !== 'normal') && objectRefs.has(id))

  return (
    <group>
      {entries.map(([id, e]) => (
        <Badge key={id} id={id} status={e.status} health={e.health} />
      ))}
    </group>
  )
}
