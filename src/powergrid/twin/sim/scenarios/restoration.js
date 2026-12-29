import { useSimStore } from '../simStore'
import { wait, logEvent, alarm, setStatus, energize, deenergize, sparkAt, focusCameraOn, randomFrom, clearTransientFaults } from '../simActions'

const TOWERS = ['line-tower-1', 'line-tower-2', 'line-tower-3', 'line-tower-4', 'line-tower-5']
const INSPECTABLE = ['stepdown-1', 'stepdown-2', 'stepdown-3', 'stepdown-4', 'breaker-bay2', 'breaker-bay3', 'busbar-1', 'stepdown-dist-1', 'rmu-1']

function findingsFor(status, health) {
  if (['fault', 'tripped', 'isolated', 'locked-out'].includes(status))
    return ['Visible arc/heat damage near the bushing', 'Oil discoloration and a faint burning odor', 'Recommend immediate de-energized inspection']
  if (status === 'warning') return ['Elevated thermal signature (+18°C over baseline)', 'Minor corrosion on the support structure', 'Schedule a follow-up inspection within 30 days']
  if (health < 92) return ['Surface wear consistent with normal aging', 'No immediate safety concerns', 'Add to next routine maintenance pass']
  return ['No visible defects', 'Thermal signature nominal', 'Asset in good condition']
}

export const restorationScenarios = [
  {
    id: 'maintenance-shutdown',
    icon: '👷',
    name: 'Maintenance Shutdown',
    category: 'Operations',
    description: 'An engineer isolates a bay, applies a lock-out tag, and works on it safely before restoring it.',
    repeatDelay: 9000,
    async run() {
      const bay = 'breaker-bay6'
      focusCameraOn(bay, { distance: 16, height: 9, label: 'Maintenance' })
      alarm('info', 'Maintenance request approved for Bay 7 (Capacitor Bank).')
      setStatus(bay, 'warning')
      await wait(900)
      setStatus(bay, 'maintenance')
      setStatus('capbank-1', 'maintenance')
      logEvent('Bay 7 isolated and earthed - lock-out/tag-out applied. Crew working.', 'warning')
      await wait(4000)
      logEvent('Work complete - lock-out removed, earths lifted.', 'info')
      setStatus(bay, 'normal')
      setStatus('capbank-1', 'normal')
      alarm('success', 'Bay 7 returned to service after scheduled maintenance.')
      await wait(2500)
    },
  },
  {
    id: 'drone-inspection',
    icon: '🚁',
    name: 'Drone Inspection',
    category: 'Operations',
    description: 'An autonomous drone flies out to visually inspect equipment and reports its condition.',
    repeatDelay: 10000,
    async run() {
      const abnormal = Object.entries(useSimStore.getState().equipment).filter(([, e]) => e.status !== 'normal')
      const targetId = abnormal.length ? randomFrom(abnormal)[0] : randomFrom(INSPECTABLE)
      useSimStore.getState().setDroneReport(null)
      useSimStore.getState().setDrone({ active: true, targetId })
      focusCameraOn(targetId, { distance: 20, height: 11, label: 'Drone inspection' })
      alarm('info', `Drone launched - flying to inspect ${targetId}.`)
      await wait(3500)
      useSimStore.getState().setScenarioStep(`Scanning ${targetId} with thermal + optical cameras…`)
      await wait(2000)
      const eq = useSimStore.getState().equipment[targetId] ?? { status: 'normal', health: 95 }
      const report = {
        targetId,
        label: targetId,
        health: Math.round(eq.health),
        temp: eq.temp ?? 42,
        findings: findingsFor(eq.status, eq.health),
        at: useSimStore.getState().simTime,
      }
      useSimStore.getState().setDroneReport(report)
      alarm('success', `Drone inspection complete: ${targetId} health index ${report.health}%.`)
      await wait(3500)
      useSimStore.getState().setDrone(null)
      await wait(1500)
    },
  },
  {
    id: 'fault-locator',
    icon: '📍',
    name: 'Fault Locator',
    category: 'Operations',
    description: 'Traveling-wave analysis from both line ends pinpoints the exact fault location.',
    repeatDelay: 7000,
    async run() {
      const idx = Math.floor(Math.random() * TOWERS.length)
      const target = TOWERS[idx]
      focusCameraOn(target, { distance: 26, height: 14, label: 'Locating fault' })
      useSimStore.getState().setScenarioStep('Correlating traveling-wave timestamps from both line ends…')
      await wait(1800)
      const km = (12.4 + idx * 4.1).toFixed(1)
      sparkAt(target)
      alarm('success', `Fault located ${km} km from the switchyard, near ${target} - crew dispatched to that span.`)
      await wait(3000)
    },
  },
  {
    id: 'mobile-generator-deployment',
    icon: '🚛',
    name: 'Mobile Generator Deployment',
    category: 'Operations',
    description: 'A truck-mounted generator drives out to temporarily restore a de-energized area.',
    repeatDelay: 12000,
    async run() {
      const targetId = 'dist-pad-1'
      useSimStore.getState().setTruck({ active: true, targetId })
      focusCameraOn('stepdown-dist-1', { distance: 30, height: 15, label: 'Mobile generator en route' })
      alarm('info', 'Mobile generator dispatched to the distribution substation.')
      await wait(4500)
      useSimStore.getState().setScenarioStep('Connecting mobile generator and synchronizing…')
      await wait(1500)
      energize(['feeder-11kv', 'service'])
      setStatus('stepdown-dist-1', 'warning')
      alarm('success', 'Mobile generator online - critical loads restored while permanent repairs continue.')
      await wait(3500)
      useSimStore.getState().setTruck(null)
      setStatus('stepdown-dist-1', 'normal')
      await wait(1500)
    },
  },
  {
    id: 'load-shedding',
    icon: '🚦',
    name: 'Load Shedding',
    category: 'Operations',
    description: 'Selected non-critical feeders are deliberately disconnected to prevent a wider collapse.',
    repeatDelay: 9500,
    async run() {
      focusCameraOn('ev-1', { distance: 18, height: 10, label: 'Load shedding' })
      alarm('critical', 'Generation shortfall - initiating rotating load shed to protect system frequency.')
      setStatus('ev-1', 'shed')
      useSimStore.getState().setLoad('ev', { demand: 0 })
      await wait(1000)
      setStatus('industrial-1', 'shed')
      useSimStore.getState().setLoad('industrial', { demand: Math.max(0.15, useSimStore.getState().loads.industrial.demand - 0.35) })
      alarm('warning', 'EV charging and part of the industrial load shed - frequency stabilizing.')
      await wait(4000)
      setStatus('ev-1', 'normal')
      setStatus('industrial-1', 'normal')
      alarm('success', 'System stable - shed loads reconnected.')
      await wait(2000)
    },
  },
  {
    id: 'emergency-restoration',
    icon: '🚑',
    name: 'Emergency Restoration',
    category: 'Operations',
    description: 'Operators bring the system back step-by-step, bay by bay, after a fault.',
    repeatDelay: 8000,
    async run() {
      const s = useSimStore.getState()
      const tripped = Object.entries(s.equipment).filter(([, e]) => ['tripped', 'fault', 'isolated', 'locked-out'].includes(e.status))
      if (tripped.length === 0) {
        logEvent('Nothing to restore right now - triggering a fault to demonstrate on.', 'info')
        sparkAt('breaker-bay3')
        setStatus('breaker-bay3', 'tripped')
        deenergize(['stepdown-2'])
        await wait(1500)
      }
      const toRestore = Object.entries(useSimStore.getState().equipment).filter(([, e]) => ['tripped', 'fault', 'isolated', 'locked-out'].includes(e.status))
      alarm('info', `Beginning step-by-step restoration of ${toRestore.length} affected device(s).`)
      for (const [id] of toRestore) {
        focusCameraOn(id, { distance: 18, height: 10, label: 'Restoring' })
        useSimStore.getState().setScenarioStep(`Restoring ${id}…`)
        await wait(1200)
        setStatus(id, 'normal', { temp: 45 })
        logEvent(`${id} restored to service.`, 'success')
      }
      energize(['stepdown-1', 'stepdown-2', 'stepdown-3', 'stepdown-4', 'incoming-line', 'line-1', 'opgw-1', 'dist-feed', 'feeder-11kv', 'service'])
      alarm('success', 'Restoration complete - all customers back on service.')
      await wait(3000)
    },
  },
  {
    id: 'city-power-restoration',
    icon: '🏙️',
    name: 'City Power Restoration',
    category: 'Operations',
    description: 'A full-city rolling restoration: substation first, then feeders, then neighborhoods.',
    repeatDelay: 9000,
    async run() {
      clearTransientFaults()
      alarm('info', 'City-wide restoration sequence starting.')
      deenergize(['dist-feed', 'feeder-11kv', 'service'])
      setStatus('stepdown-dist-1', 'warning')
      focusCameraOn('stepdown-dist-1', { distance: 26, height: 14, label: 'Step 1/4' })
      useSimStore.getState().setScenarioStep('Step 1/4: energizing distribution substation…')
      await wait(1500)
      energize(['dist-feed'])
      setStatus('stepdown-dist-1', 'normal')
      focusCameraOn('rmu-1', { distance: 20, height: 11, label: 'Step 2/4' })
      useSimStore.getState().setScenarioStep('Step 2/4: closing the 11kV feeder breaker…')
      await wait(1500)
      energize(['feeder-11kv'])
      setStatus('rmu-1', 'normal')
      focusCameraOn('residential-1', { distance: 22, height: 12, label: 'Step 3/4' })
      useSimStore.getState().setScenarioStep('Step 3/4: restoring residential + commercial blocks…')
      await wait(1500)
      setStatus('residential-1', 'normal')
      setStatus('residential-2', 'normal')
      setStatus('commercial-1', 'normal')
      focusCameraOn('industrial-1', { distance: 22, height: 12, label: 'Step 4/4' })
      useSimStore.getState().setScenarioStep('Step 4/4: restoring industrial + EV load…')
      await wait(1500)
      energize(['service'])
      setStatus('industrial-1', 'normal')
      setStatus('ev-1', 'normal')
      alarm('success', 'City power fully restored across all neighborhoods.')
      await wait(3500)
    },
  },
]
