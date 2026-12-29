import { useSimStore } from '../simStore'
import { wait, logEvent, alarm, setStatus, fireAt, clearFireAt, smokeAt, clearSmokeAt, focusCameraOn, clearTransientFaults, randomFrom } from '../simActions'

const XFMRS = ['stepdown-1', 'stepdown-2', 'stepdown-3', 'stepdown-4']

export const securityScenarios = [
  {
    id: 'cyber-attack',
    icon: '💻',
    name: 'Cyber Attack',
    category: 'Security',
    description: 'Anomalous commands appear on the SCADA link; the operator isolates it and blocks the intrusion.',
    repeatDelay: 10000,
    async run() {
      const s = useSimStore.getState()
      focusCameraOn('control-building-1', { distance: 22, height: 12, label: 'SCADA anomaly' })
      s.setSecurity({ alertLevel: 'breach' })
      alarm('critical', 'SCADA anomaly detected: unauthorized breaker-open commands from an untrusted host.')
      setStatus('control-building-1', 'warning')
      s.setScenarioStep('Cybersecurity system isolating the SCADA network segment…')
      await wait(2200)
      alarm('warning', 'Network segment isolated - operator has switched to manual/local control.')
      await wait(2200)
      useSimStore.getState().setSecurity({ alertLevel: 'normal' })
      setStatus('control-building-1', 'normal')
      alarm('success', 'Intrusion contained - no breaker operations were executed. Forensics package saved for review.')
      await wait(2500)
    },
  },
  {
    id: 'substation-intrusion',
    icon: '🔒',
    name: 'Substation Intrusion',
    category: 'Security',
    description: 'A perimeter sensor trips, triggering a security alarm and a camera response.',
    repeatDelay: 9000,
    async run() {
      const s = useSimStore.getState()
      focusCameraOn('cctv-1', { distance: 18, height: 10, label: 'Perimeter alarm' })
      s.setSecurity({ alertLevel: 'elevated' })
      alarm('warning', 'Perimeter fence sensor triggered near the main gate.')
      setStatus('cctv-1', 'warning')
      await wait(2000)
      alarm('critical', 'Unauthorized entry confirmed by camera - security dispatched, local authorities notified.')
      await wait(3500)
      useSimStore.getState().setSecurity({ alertLevel: 'normal' })
      setStatus('cctv-1', 'normal')
      logEvent('Site secured - incident report filed.', 'success')
      await wait(2500)
    },
  },
  {
    id: 'cctv-detection',
    icon: '📹',
    name: 'CCTV Detection',
    category: 'Security',
    description: 'AI video analytics flags suspicious activity near the switchyard fence line.',
    repeatDelay: 8000,
    async run() {
      focusCameraOn('cctv-1', { distance: 18, height: 10, label: 'CCTV analytics' })
      setStatus('cctv-1', 'warning')
      alarm('info', 'AI video analytics: person detected loitering near the fence line for >2 minutes.')
      await wait(2500)
      alarm('warning', 'Confidence 92% - flagging for operator review.')
      await wait(2500)
      setStatus('cctv-1', 'normal')
      logEvent('Operator reviewed footage - authorized contractor, false alarm cleared.', 'success')
      await wait(2000)
    },
  },
  {
    id: 'fire-detection',
    icon: '🚒',
    name: 'Fire Detection',
    category: 'Security',
    description: 'Smoke is detected inside the transformer yard and the alarm system activates.',
    repeatDelay: 10000,
    async run() {
      clearTransientFaults()
      const target = randomFrom(XFMRS)
      focusCameraOn(target, { distance: 20, height: 11, label: 'Smoke detected' })
      smokeAt(target, 0.6)
      setStatus(target, 'warning')
      alarm('critical', `Smoke detected near ${target} - fire alarm activated.`)
      await wait(2000)
      fireAt(target, 0.5)
      setStatus(target, 'fault')
      alarm('critical', 'Flame confirmed - automatic fire suppression arming.')
      await wait(4000)
    },
  },
  {
    id: 'fire-suppression',
    icon: '🧯',
    name: 'Fire Suppression',
    category: 'Security',
    description: 'The automatic deluge/CO2 suppression system activates and extinguishes a transformer fire.',
    repeatDelay: 11000,
    async run() {
      clearTransientFaults()
      const target = randomFrom(XFMRS)
      focusCameraOn(target, { distance: 20, height: 11, label: 'Fire suppression' })
      fireAt(target, 0.6)
      setStatus(target, 'fault')
      alarm('critical', `Fire confirmed at ${target}.`)
      await wait(1200)
      setStatus('fireprotection-1', 'warning')
      alarm('warning', 'Automatic suppression system discharging.')
      await wait(2500)
      clearFireAt(target)
      smokeAt(target, 0.3)
      await wait(2000)
      clearSmokeAt(target)
      setStatus(target, 'isolated')
      setStatus('fireprotection-1', 'normal')
      alarm('success', 'Fire extinguished - unit isolated for inspection before being returned to service.')
      await wait(3000)
    },
  },
]
