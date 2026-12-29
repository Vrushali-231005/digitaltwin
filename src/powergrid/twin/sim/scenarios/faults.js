import { useSimStore } from '../simStore'
import {
  wait,
  logEvent,
  alarm,
  setStatus,
  setStatusMany,
  sparkAt,
  fireAt,
  clearFireAt,
  smokeAt,
  clearSmokeAt,
  tripBreaker,
  closeBreaker,
  autoRecloseSequence,
  focusCameraOn,
  randomFrom,
  clearTransientFaults,
} from '../simActions'

const TOWERS = ['line-tower-1', 'line-tower-2', 'line-tower-3', 'line-tower-4', 'line-tower-5']
const LINE_FEED = ['incoming-line', 'line-1', 'opgw-1']
const XFMR_BAYS = [
  { bay: 'breaker-bay2', feed: ['stepdown-1'], xfmr: 'stepdown-1', label: 'Transformer T1' },
  { bay: 'breaker-bay3', feed: ['stepdown-2'], xfmr: 'stepdown-2', label: 'Transformer T2' },
  { bay: 'breaker-bay4', feed: ['stepdown-3'], xfmr: 'stepdown-3', label: 'Transformer T3' },
  { bay: 'breaker-bay5', feed: ['stepdown-4'], xfmr: 'stepdown-4', label: 'Transformer T4' },
]

export const faultScenarios = [
  {
    id: 'transmission-line-failure',
    icon: '🚨',
    name: 'Transmission Line Failure',
    category: 'Faults & Protection',
    description: 'A conductor breaks mid-span. The line breaker trips and stays open until crews repair it.',
    repeatDelay: 9000,
    async run() {
      clearTransientFaults()
      const target = randomFrom(TOWERS)
      focusCameraOn(`${target}-insulator-b`, { label: 'Conductor failure' })
      await wait(600)
      alarm('critical', `Conductor failure detected near ${target} - protection is isolating the line.`)
      sparkAt(`${target}-insulator-b`)
      await tripBreaker('breaker-bay0', LINE_FEED)
      setStatus(target, 'fault')
      setStatus('transmission-line-1', 'fault')
      logEvent('Local generation continues to serve the switchyard; import/export over this line is unavailable until repaired.', 'warning')
      await wait(3000)
    },
  },
  {
    id: 'short-circuit',
    icon: '💥',
    name: 'Short Circuit',
    category: 'Faults & Protection',
    description: 'A bolted fault on a transformer bay - sparks, breaker trip, relay operation and isolation.',
    repeatDelay: 8500,
    async run() {
      clearTransientFaults()
      const t = randomFrom(XFMR_BAYS)
      focusCameraOn(t.bay, { distance: 18, height: 10, label: `Short circuit - ${t.label}` })
      await wait(500)
      sparkAt(t.bay)
      alarm('critical', `Overcurrent relay picked up - fault current exceeds 40 kA at ${t.label}.`)
      await wait(400)
      logEvent('Differential relay confirms internal fault - trip signal sent.', 'critical')
      await tripBreaker(t.bay, t.feed, { instant: true })
      sparkAt(t.bay)
      setStatus(t.xfmr, 'isolated')
      logEvent('Fault isolated in under 80 ms - no damage to adjacent bays.', 'success')
      await wait(3000)
    },
  },
  {
    id: 'transformer-overheating',
    icon: '🔥',
    name: 'Transformer Overheating',
    category: 'Faults & Protection',
    description: 'Cooling failure lets oil temperature climb until thermal protection trips the unit.',
    repeatDelay: 9500,
    async run() {
      clearTransientFaults()
      const t = randomFrom(XFMR_BAYS)
      focusCameraOn(t.xfmr, { distance: 20, height: 10, label: `Overheating - ${t.label}` })
      alarm('warning', `${t.label}: cooling fan fault - oil temperature climbing.`)
      for (let i = 0; i < 6; i++) {
        await wait(450)
        const temp = 55 + i * 12
        setStatus(t.xfmr, temp > 100 ? 'fault' : 'warning', { temp })
        smokeAt(t.xfmr, Math.min(1, i / 5))
        if (temp > 80) useSimStore.getState().addAlarm(temp > 100 ? 'critical' : 'warning', `${t.label} oil temperature ${temp}°C`)
      }
      alarm('critical', `${t.label} reached trip temperature (115°C) - protection tripping the bay.`)
      await tripBreaker(t.bay, t.feed, { instant: true })
      clearSmokeAt(t.xfmr)
      setStatus(t.xfmr, 'fault', { temp: 115 })
      logEvent('Transformer withdrawn from service for inspection - dissolved-gas analysis requested.', 'info')
      await wait(3000)
    },
  },
  {
    id: 'lightning-strike',
    icon: '⚡',
    name: 'Lightning Strike',
    category: 'Faults & Protection',
    description: 'A direct strike on a tower causes a transient flashover that the line protection clears.',
    repeatDelay: 7000,
    async run() {
      clearTransientFaults()
      const target = randomFrom(TOWERS)
      focusCameraOn(target, { distance: 30, height: 18, label: 'Watching for a strike' })
      await wait(700)
      useSimStore.getState().triggerLightning(target)
      sparkAt(target)
      alarm('critical', `Lightning strike recorded at ${target} - traveling wave detected by both line ends.`)
      let cleared = false
      await tripBreaker('breaker-bay0', LINE_FEED, { instant: true })
      setTimeout(() => (cleared = true), 900)
      await autoRecloseSequence('breaker-bay0', LINE_FEED, () => !cleared, 1)
      setStatus(target, 'normal')
      await wait(2000)
    },
  },
  {
    id: 'storm-damage',
    icon: '🌪️',
    name: 'Storm Damage',
    category: 'Faults & Protection',
    description: 'High wind galloping and debris cause repeated faults on the transmission corridor.',
    repeatDelay: 11000,
    async run() {
      clearTransientFaults()
      useSimStore.getState().setWeather({ type: 'storm', windSpeed: 85, cloudiness: 0.95 })
      const target = randomFrom(TOWERS)
      focusCameraOn(target, { distance: 32, height: 16, label: 'Storm damage' })
      alarm('warning', 'Severe wind warning - 85 km/h gusts across the transmission corridor.')
      await wait(1200)
      const persistent = Math.random() < 0.5
      sparkAt(target)
      await tripBreaker('breaker-bay0', LINE_FEED, { instant: true })
      const ok = await autoRecloseSequence('breaker-bay0', LINE_FEED, () => persistent, 3)
      if (!ok) alarm('critical', 'Line remains locked out - storm damage suspected, dispatching a line crew.')
      else alarm('success', 'Line restored - fault was transient wind-induced flashover.')
      await wait(2500)
      useSimStore.getState().setWeather({ type: 'clear', windSpeed: 8, cloudiness: 0.15 })
    },
  },
  {
    id: 'tree-contact',
    icon: '🌳',
    name: 'Tree Contact',
    category: 'Faults & Protection',
    description: 'A tree falls on a distribution line, tripping the recloser which clears the branch on reclose.',
    repeatDelay: 8000,
    async run() {
      clearTransientFaults()
      focusCameraOn('recloser-1', { distance: 16, height: 9, label: 'Tree contact' })
      await wait(500)
      alarm('warning', 'Vegetation contact detected on the 11kV feeder.')
      sparkAt('recloser-1')
      await tripBreaker('recloser-1', ['feeder-11kv', 'service'], { instant: true })
      await wait(1200)
      setStatus('recloser-1', 'normal')
      useSimStore.getState().setEdges(['feeder-11kv', 'service'], { energized: true })
      alarm('success', 'Recloser restored the feeder - branch cleared itself on the first reclose attempt.')
      await wait(2500)
    },
  },
  {
    id: 'ice-loading',
    icon: '❄️',
    name: 'Ice Loading',
    category: 'Faults & Protection',
    description: 'Ice accretion adds mechanical load and sag to conductors, cutting the safe thermal rating.',
    repeatDelay: 9000,
    async run() {
      clearTransientFaults()
      useSimStore.getState().setWeather({ type: 'storm', tempC: -6, windSpeed: 20, cloudiness: 0.8 })
      const pair = [randomFrom(TOWERS), randomFrom(TOWERS)]
      focusCameraOn(pair[0], { distance: 28, height: 15, label: 'Ice accretion' })
      setStatusMany(pair, 'warning')
      alarm('warning', 'Ice accretion on conductors - sag increasing, thermal rating reduced ~18%.')
      await wait(3200)
      setStatusMany(pair, 'normal')
      logEvent('Line current kept below the de-rated ice-season limit - no trip required.', 'success')
      await wait(1500)
      useSimStore.getState().setWeather({ type: 'clear', tempC: 24, windSpeed: 8, cloudiness: 0.15 })
    },
  },
  {
    id: 'bird-strike',
    icon: '🦅',
    name: 'Bird Strike',
    category: 'Faults & Protection',
    description: 'A large bird bridges an insulator string, causing a brief flashover.',
    repeatDelay: 7000,
    async run() {
      clearTransientFaults()
      const target = `${randomFrom(TOWERS)}-insulator-b`
      focusCameraOn(target, { distance: 14, height: 6, label: 'Bird strike' })
      await wait(500)
      sparkAt(target)
      alarm('warning', 'Flashover on insulator string - suspected bird contact.')
      await tripBreaker('breaker-bay0', LINE_FEED, { instant: true })
      await wait(900)
      await closeBreaker('breaker-bay0', LINE_FEED)
      alarm('success', 'Reclose successful - momentary bird-contact fault cleared.')
      await wait(2500)
    },
  },
  {
    id: 'wildfire-risk',
    icon: '🔥',
    name: 'Wildfire Risk',
    category: 'Faults & Protection',
    description: 'Fire risk near the corridor triggers a precautionary public-safety power shutoff.',
    repeatDelay: 13000,
    async run() {
      clearTransientFaults()
      useSimStore.getState().setWeather({ type: 'clear', tempC: 39, windSpeed: 45, cloudiness: 0.05 })
      const target = randomFrom(TOWERS)
      focusCameraOn(target, { distance: 26, height: 14, label: 'Wildfire risk' })
      fireAt(target, 0.8)
      alarm('critical', `Wildfire risk detected near the transmission corridor at ${target} - initiating precautionary shutoff.`)
      await wait(1500)
      await tripBreaker('breaker-bay0', LINE_FEED, { instant: true })
      logEvent('Line de-energized as a precaution while fire crews operate near the corridor.', 'warning')
      await wait(4000)
      clearFireAt(target)
      alarm('info', 'Fire risk downgraded - line cleared for re-energization.')
      await wait(1500)
      useSimStore.getState().setWeather({ type: 'clear', tempC: 24, windSpeed: 8, cloudiness: 0.15 })
    },
  },
  {
    id: 'flooded-substation',
    icon: '🌊',
    name: 'Flooded Substation',
    category: 'Faults & Protection',
    description: 'Rising water forces an emergency shutdown of the distribution substation.',
    repeatDelay: 13000,
    async run() {
      clearTransientFaults()
      focusCameraOn('stepdown-dist-1', { distance: 30, height: 16, label: 'Flooding' })
      useSimStore.getState().setFlood({ targetId: 'dist-pad-1', level: 0 })
      alarm('critical', 'Water rising in the distribution substation yard.')
      for (let i = 1; i <= 5; i++) {
        await wait(500)
        useSimStore.getState().setFlood({ targetId: 'dist-pad-1', level: i / 5 })
      }
      setStatusMany(['stepdown-dist-1', 'rmu-1'], 'fault')
      useSimStore.getState().setEdges(['feeder-11kv', 'service'], { energized: false, loadFactor: 0 })
      alarm('critical', 'Distribution substation shut down on flood protection - customers on this feeder are without power.')
      await wait(4500)
      useSimStore.getState().setFlood(null)
    },
  },
  {
    id: 'earthquake',
    icon: '🌍',
    name: 'Earthquake',
    category: 'Faults & Protection',
    description: 'Ground motion damages multiple bays simultaneously; protection isolates each automatically.',
    repeatDelay: 14000,
    async run() {
      clearTransientFaults()
      focusCameraOn('busbar-1', { distance: 42, height: 26, label: 'Seismic event' })
      alarm('critical', 'Seismic event detected - magnitude sufficient to trigger automatic isolation.')
      await wait(500)
      const [a, b] = [randomFrom(XFMR_BAYS), randomFrom(XFMR_BAYS)]
      sparkAt('busbar-1')
      sparkAt(a.xfmr)
      await Promise.all([tripBreaker(a.bay, a.feed, { instant: true }), tripBreaker(b.bay, b.feed, { instant: true })])
      setStatusMany(['busbar-1', 'control-building-1'], 'warning')
      alarm('warning', 'Two transformer bays isolated on seismic protection. Structural inspection required before re-energizing.')
      await wait(4000)
    },
  },
  {
    id: 'blackout-propagation',
    icon: '🌍',
    name: 'Blackout Propagation',
    category: 'Faults & Protection',
    description: 'A single trip overloads the remaining paths, cascading into a wider regional blackout.',
    repeatDelay: 15000,
    async run() {
      clearTransientFaults()
      focusCameraOn(XFMR_BAYS[0].bay, { distance: 26, height: 14, label: 'Cascade beginning' })
      await wait(500)
      alarm('critical', `${XFMR_BAYS[0].label} bay tripped on overcurrent - remaining bays now carrying redistributed load.`)
      await tripBreaker(XFMR_BAYS[0].bay, XFMR_BAYS[0].feed, { instant: true })
      await wait(1200)
      useSimStore.getState().setMetrics({ frequency: 49.4 })
      alarm('warning', 'Frequency falling - remaining transformers now overloaded.')
      await wait(1200)
      focusCameraOn(XFMR_BAYS[2].bay, { distance: 26, height: 14, label: 'Cascading trip' })
      await tripBreaker(XFMR_BAYS[2].bay, XFMR_BAYS[2].feed, { instant: true })
      alarm('critical', `Cascading trip: ${XFMR_BAYS[2].label} bay opened on overload protection.`)
      await wait(1000)
      focusCameraOn(XFMR_BAYS[3].bay, { distance: 26, height: 14, label: 'Cascading trip' })
      await tripBreaker(XFMR_BAYS[3].bay, XFMR_BAYS[3].feed, { instant: true })
      alarm('critical', `Cascading trip: ${XFMR_BAYS[3].label} bay opened on overload protection.`)
      useSimStore.getState().setEdges(['dist-feed', 'feeder-11kv', 'service'], { energized: false, loadFactor: 0 })
      useSimStore.getState().setMetrics({ frequency: 48.6 })
      alarm('critical', 'Regional blackout: distribution area de-energized. Run "Emergency Restoration" to begin step-by-step recovery.')
      await wait(6000)
      useSimStore.getState().setMetrics({ frequency: 50.0 })
    },
  },
]
