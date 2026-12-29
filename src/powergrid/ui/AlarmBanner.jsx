import { useSimStore } from '../twin/sim/simStore'

const STYLE = {
  critical: 'bg-red-500/90 border-red-300',
  warning: 'bg-amber-500/90 border-amber-300',
  success: 'bg-emerald-500/90 border-emerald-300',
  info: 'bg-sky-500/90 border-sky-300',
}

export default function AlarmBanner() {
  const alarms = useSimStore((s) => s.alarms)
  const latest = alarms[0]
  if (!latest) return null

  return (
    <div className="pointer-events-none fixed left-1/2 top-5 z-40 -translate-x-1/2">
      <div
        key={latest.id}
        className={`rounded-full border px-4 py-1.5 text-xs font-semibold text-black shadow-lg ${STYLE[latest.severity] ?? STYLE.info}`}
      >
        {latest.message}
      </div>
    </div>
  )
}
