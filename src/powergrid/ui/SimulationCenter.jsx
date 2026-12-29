import { useMemo, useState } from 'react'
import { useSimStore } from '../twin/sim/simStore'
import { ALL_SCENARIOS, CATEGORIES, runScenario } from '../twin/sim/scenarios/index'
import { resolveIssue } from '../twin/sim/simActions'

function Gauge({ label, value, unit, min, max, good = true }) {
  const pct = Math.max(0, Math.min(1, (value - min) / (max - min)))
  return (
    <div>
      <div className="mb-1 flex justify-between text-[10px] text-white/50">
        <span>{label}</span>
        <span className={good ? 'text-white' : 'text-amber-400'}>
          {value}
          {unit}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-white/10">
        <div className={`h-1.5 rounded-full ${good ? 'bg-emerald-400' : 'bg-amber-400'}`} style={{ width: `${pct * 100}%` }} />
      </div>
    </div>
  )
}

function Dashboard() {
  const metrics = useSimStore((s) => s.metrics)
  const weather = useSimStore((s) => s.weather)
  const security = useSimStore((s) => s.security)
  const sources = useSimStore((s) => s.sources)

  const freqGood = Math.abs(metrics.frequency - 50) < 0.3
  const voltGood = metrics.voltage > 0.95 && metrics.voltage < 1.06

  return (
    <div className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-3">
      <div className="grid grid-cols-2 gap-3">
        <Gauge label="Frequency" value={metrics.frequency.toFixed(2)} unit=" Hz" min={48} max={52} good={freqGood} />
        <Gauge label="Voltage" value={metrics.voltage.toFixed(3)} unit=" pu" min={0.85} max={1.15} good={voltGood} />
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
        <div className="rounded-lg bg-black/30 py-1.5">
          <div className="text-white/40">Generation</div>
          <div className="text-sm font-semibold text-emerald-400">{metrics.totalGeneration.toFixed(1)} MW</div>
        </div>
        <div className="rounded-lg bg-black/30 py-1.5">
          <div className="text-white/40">Load</div>
          <div className="text-sm font-semibold text-sky-400">{metrics.totalLoad.toFixed(1)} MW</div>
        </div>
        <div className="rounded-lg bg-black/30 py-1.5">
          <div className="text-white/40">{metrics.importExport >= 0 ? 'Export' : 'Import'}</div>
          <div className="text-sm font-semibold text-white">{Math.abs(metrics.importExport).toFixed(1)} MW</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 text-[10px] text-white/60">
        <div>
          Weather: <span className="text-white">{weather.type}</span> · {weather.windSpeed.toFixed(0)} km/h · {weather.tempC}°C
        </div>
        <div>
          Security:{' '}
          <span className={security.alertLevel === 'normal' ? 'text-emerald-400' : 'text-red-400'}>{security.alertLevel}</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
        <div className="rounded-lg bg-black/30 py-1">
          <div className="text-white/40">G1/G2</div>
          <div className="text-white">
            {Math.round(sources.generator1.output * 100)}% / {Math.round(sources.generator2.output * 100)}%
          </div>
        </div>
        <div className="rounded-lg bg-black/30 py-1">
          <div className="text-white/40">Solar</div>
          <div className="text-white">{Math.round(sources.solar1.output * 100)}%</div>
        </div>
        <div className="rounded-lg bg-black/30 py-1">
          <div className="text-white/40">BESS SoC</div>
          <div className="text-white">{Math.round(sources.bess1.soc * 100)}%</div>
        </div>
      </div>
    </div>
  )
}

function EventLog({ tall }) {
  const log = useSimStore((s) => s.log)
  const color = { critical: 'text-red-400', warning: 'text-amber-400', success: 'text-emerald-400', info: 'text-white/60' }
  return (
    <div className={`${tall ? 'flex-1' : 'max-h-40'} space-y-1 overflow-y-auto rounded-xl border border-white/10 bg-black/30 p-2 text-[11px]`}>
      {log.map((l) => (
        <div key={l.id} className={color[l.severity] ?? 'text-white/60'}>
          {l.message}
        </div>
      ))}
    </div>
  )
}

function TrainingScorecard() {
  const training = useSimStore((s) => s.training)
  const stopTraining = useSimStore((s) => s.stopTraining)
  if (!training.active) return null
  return (
    <div className="flex items-center justify-between rounded-xl border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-xs">
      <div>
        <div className="font-semibold text-amber-300">Training Mode</div>
        <div className="text-white/60">
          Score: <span className="text-white">{training.score}</span> · Events: {training.events}
        </div>
      </div>
      <button onClick={stopTraining} className="rounded-lg bg-white/10 px-2 py-1 text-white hover:bg-white/20">
        End
      </button>
    </div>
  )
}

function DroneReportCard() {
  const report = useSimStore((s) => s.droneReport)
  if (!report) return null
  return (
    <div className="rounded-xl border border-sky-400/30 bg-sky-400/10 p-3 text-xs">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="font-semibold text-sky-300">🚁 Drone Inspection Report</span>
        <span className="text-white/50">{report.label}</span>
      </div>
      <div className="mb-2 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-lg bg-black/30 py-1">
          <div className="text-white/40">Health Index</div>
          <div className="font-semibold text-white">{report.health}%</div>
        </div>
        <div className="rounded-lg bg-black/30 py-1">
          <div className="text-white/40">Thermal</div>
          <div className="font-semibold text-white">{report.temp}°C</div>
        </div>
      </div>
      <ul className="list-disc space-y-0.5 pl-4 text-white/70">
        {report.findings.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
    </div>
  )
}

function RunningView() {
  const scenarioLabel = useSimStore((s) => s.scenarioLabel)
  const scenarioStep = useSimStore((s) => s.scenarioStep)
  const reset = useSimStore((s) => s.reset)

  return (
    <div className="flex flex-1 flex-col gap-3 overflow-hidden px-4 py-4">
      <div className="rounded-xl border border-sky-400/40 bg-sky-400/10 px-3 py-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-sky-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />▶ {scenarioLabel}
        </div>
        {scenarioStep && <div className="mt-1 text-xs text-white/70">{scenarioStep}</div>}
        <div className="mt-1 text-[10px] text-white/40">Repeating automatically - click Reset to stop.</div>
      </div>

      <TrainingScorecard />
      <DroneReportCard />

      <div className="flex gap-2">
        <button
          onClick={() => resolveIssue()}
          className="flex-1 rounded-lg bg-emerald-500/90 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
        >
          ✅ Resolve Issue
        </button>
        <button onClick={() => reset()} className="flex-1 rounded-lg bg-red-500/90 py-2 text-xs font-semibold text-white hover:bg-red-500">
          ⏹ Reset Simulation
        </button>
      </div>

      <div className="min-h-0 flex-1">
        <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/40">Event Log</div>
        <EventLog tall />
      </div>
    </div>
  )
}

function PickerView() {
  const [category, setCategory] = useState(CATEGORIES[0])
  const reset = useSimStore((s) => s.reset)
  const items = useMemo(() => ALL_SCENARIOS.filter((s) => s.category === category), [category])

  return (
    <>
      <div className="space-y-3 px-4 pt-4">
        <Dashboard />
        <button
          onClick={() => reset()}
          className="w-full rounded-lg border border-white/15 bg-white/5 py-1.5 text-xs font-medium text-white/80 hover:bg-white/15"
        >
          Reset simulation to normal operation
        </button>
      </div>

      <div className="mt-3 flex gap-1 overflow-x-auto border-y border-white/10 px-3 py-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium ${
              category === c ? 'bg-white text-black' : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-1.5 overflow-y-auto px-3 py-3">
        {items.map((s) => (
          <button
            key={s.id}
            onClick={() => runScenario(s)}
            className="flex w-full items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-left hover:bg-white/10"
          >
            <span className="text-lg leading-none">{s.icon}</span>
            <span className="min-w-0">
              <span className="block text-[13px] font-medium">{s.name}</span>
              <span className="block text-[11px] leading-snug text-white/50">{s.description}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="border-t border-white/10 px-3 py-3">
        <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/40">Event Log</div>
        <EventLog />
      </div>
    </>
  )
}

export default function SimulationCenter({ open, onClose }) {
  const activeScenarioId = useSimStore((s) => s.activeScenarioId)

  if (!open) return null

  return (
    <div className="pointer-events-auto fixed inset-y-0 right-0 z-30 flex w-full max-w-md flex-col border-l border-white/15 bg-black/85 text-white shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div>
          <div className="text-sm font-semibold">Simulation Center</div>
          <div className="text-[11px] text-white/50">{ALL_SCENARIOS.length} scenarios · live grid engine</div>
        </div>
        <button onClick={onClose} className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close">
          ✕
        </button>
      </div>

      {activeScenarioId ? <RunningView /> : <PickerView />}
    </div>
  )
}
