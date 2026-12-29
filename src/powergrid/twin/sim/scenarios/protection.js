import { useSimStore } from '../simStore'
import {
  wait,
  logEvent,
  alarm,
  setStatus,
  tripBreaker,
  closeBreaker,
  autoRecloseSequence,
  energize,
  deenergize,
  focusCameraOn,
  clearTransientFaults,
} from '../simActions'

export const protectionScenarios = [
  {
    id: 'circuit-breaker-operation',
    icon: '🔌',
    name: 'Circuit Breaker Operation',
    category: 'Faults & Protection',
    description: 'Manually open and reclose Bay 5 to show a routine, healthy switching operation.',
    repeatDelay: 6000,
    async run() {
      clearTransientFaults()
      const bay = 'breaker-bay4'
      const feed = ['stepdown-3']
      focusCameraOn(bay, { distance: 16, height: 9, label: 'Bay 5 breaker' })
      await wait(500)
      logEvent('Operator command: OPEN Bay 5 breaker.', 'info')
      await tripBreaker(bay, feed, { instant: true })
      await wait(2000)
      logEvent('Operator command: CLOSE Bay 5 breaker.', 'info')
      await closeBreaker(bay, feed)
      alarm('success', 'Bay 5 breaker cycled successfully - no fault, routine switching only.')
      await wait(2500)
    },
  },
  {
    id: 'relay-protection',
    icon: '🛡️',
    name: 'Relay Protection',
    category: 'Faults & Protection',
    description: 'Distance, differential and overcurrent relays each pick up and issue a trip signal.',
    repeatDelay: 7500,
    async run() {
      clearTransientFaults()
      const bay = 'breaker-bay3'
      focusCameraOn(bay, { distance: 16, height: 9, label: 'Relay operation' })
      useSimStore.getState().setScenarioStep('Distance relay: fault within Zone 1 (0-80% of line)…')
      alarm('info', '21 Distance Relay: Zone 1 fault detected, instantaneous trip.')
      await wait(700)
      alarm('info', '87 Differential Relay: current mismatch above threshold - internal fault confirmed.')
      await wait(700)
      alarm('info', '50/51 Overcurrent Relay: fault current 38x rated - instantaneous element picked up.')
      await wait(700)
      await tripBreaker(bay, ['stepdown-2'], { instant: true })
      await wait(1500)
      await closeBreaker(bay, ['stepdown-2'])
      logEvent('Relay test complete - all three protection functions operated correctly within 80 ms.', 'success')
      await wait(2500)
    },
  },
  {
    id: 'automatic-recloser',
    icon: '🔄',
    name: 'Automatic Recloser',
    category: 'Faults & Protection',
    description: 'The 11kV recloser trips on a transient fault and automatically restores the feeder.',
    repeatDelay: 8000,
    async run() {
      clearTransientFaults()
      focusCameraOn('recloser-1', { distance: 16, height: 9, label: 'Recloser operating' })
      await wait(500)
      const persistFor = 1200
      const start = Date.now()
      alarm('warning', 'Transient fault detected on the 11kV feeder - recloser operating.')
      await tripBreaker('recloser-1', ['feeder-11kv', 'service'], { instant: true })
      await autoRecloseSequence('recloser-1', ['feeder-11kv', 'service'], () => Date.now() - start < persistFor, 3)
      await wait(2500)
    },
  },
  {
    id: 'network-reconfiguration',
    icon: '🔀',
    name: 'Network Reconfiguration',
    category: 'Faults & Protection',
    description: 'A tripped bay is bypassed by closing an alternate tie, restoring supply via a different path.',
    repeatDelay: 8500,
    async run() {
      clearTransientFaults()
      const bay = 'breaker-bay4'
      const feed = ['stepdown-3']
      focusCameraOn(bay, { distance: 18, height: 10, label: 'Reconfiguring' })
      await tripBreaker(bay, feed, { instant: true })
      alarm('warning', 'Bay 5 open - Transformer T3 without normal supply.')
      await wait(1500)
      useSimStore.getState().setScenarioStep('Closing bus-tie to reroute supply via Bay 4…')
      await wait(1200)
      setStatus(bay, 'isolated')
      energize(feed, { flowDir: -1 })
      alarm('success', 'Network reconfigured - Transformer T3 now fed via the adjacent bay. No customers interrupted.')
      await wait(2500)
    },
  },
  {
    id: 'islanding',
    icon: '🌐',
    name: 'Islanding',
    category: 'Faults & Protection',
    description: 'The switchyard loses its grid tie and continues to run "islanded" on local generation alone.',
    repeatDelay: 12000,
    async run() {
      clearTransientFaults()
      focusCameraOn('breaker-bay0', { distance: 20, height: 11, label: 'Loss of grid tie' })
      alarm('critical', 'Loss of grid connection detected on the incoming transmission line.')
      await tripBreaker('breaker-bay0', ['incoming-line', 'line-1', 'opgw-1'], { instant: true })
      useSimStore.getState().setScenarioStep('Forming an island on local generation + BESS…')
      await wait(1500)
      useSimStore.getState().setSource('bess1', { output: 0.5 })
      alarm('success', 'Switchyard successfully islanded - Generators 1 & 2 and BESS are carrying local load independently.')
      await wait(4500)
      logEvent('Island stable at 50.0 Hz. Resynchronizing with the main grid.', 'info')
      await closeBreaker('breaker-bay0', ['incoming-line', 'line-1', 'opgw-1'])
      await wait(2000)
    },
  },
  {
    id: 'microgrid-operation',
    icon: '🔋',
    name: 'Microgrid Operation',
    category: 'Faults & Protection',
    description: 'The distribution area splits into a self-sufficient microgrid powered by solar + BESS.',
    repeatDelay: 12000,
    async run() {
      clearTransientFaults()
      focusCameraOn('stepdown-dist-1', { distance: 24, height: 13, label: 'Forming microgrid' })
      alarm('warning', 'Upstream outage detected - forming distribution microgrid.')
      deenergize(['dist-feed'])
      setStatus('stepdown-dist-1', 'isolated')
      await wait(1200)
      useSimStore.getState().setSource('bess1', { output: 0.7 })
      useSimStore.getState().setSource('solar1', { output: Math.max(0.5, useSimStore.getState().sources.solar1.output) })
      energize(['feeder-11kv', 'service'], { flowDir: 1 })
      alarm('success', 'Microgrid formed - residential, commercial and EV loads now served by solar + BESS only.')
      await wait(4500)
      logEvent('Reconnecting to the main grid.', 'info')
      energize(['dist-feed'])
      setStatus('stepdown-dist-1', 'normal')
      await wait(2000)
    },
  },
]
