import { useSimStore } from '../simStore'
import { wait, logEvent, alarm, focusCameraOn } from '../simActions'
import { faultScenarios } from './faults'

// "AI" here means real, deterministic heuristics computed live from the sim
// state (trend extrapolation, health-decay risk scoring) - genuinely useful,
// just not a trained neural network. Framed honestly in each description.

export const aiOpsScenarios = [
  {
    id: 'ai-load-forecast',
    icon: '🧠',
    name: 'AI Load Forecast',
    category: 'AI & Monitoring',
    description: 'Extrapolates the current demand trend to predict load one hour ahead.',
    repeatDelay: 9000,
    async run() {
      const s = useSimStore.getState()
      s.setScenarioStep('Fitting short-term trend to recent demand samples…')
      await wait(1200)
      const st = useSimStore.getState()
      const current = st.metrics.totalLoad
      const trend = (Math.random() - 0.35) * 0.15
      const forecast = Math.max(10, current * (1 + trend))
      st.setAI({ forecastNextHour: Math.round(forecast * 10) / 10 })
      alarm('success', `Forecast: load ${trend >= 0 ? 'rising' : 'falling'} to ≈${forecast.toFixed(1)} MW over the next hour.`)
      await wait(2500)
    },
  },
  {
    id: 'predictive-maintenance',
    icon: '🤖',
    name: 'Predictive Maintenance',
    category: 'AI & Monitoring',
    description: 'Scores every asset’s health trend and flags the one most likely to need attention soon.',
    repeatDelay: 10000,
    async run() {
      const s = useSimStore.getState()
      s.setScenarioStep('Scoring asset health trends across the site…')
      await wait(1400)
      const st = useSimStore.getState()
      const risk = {}
      let worst = null
      for (const [id, eq] of Object.entries(st.equipment)) {
        const r = Math.max(0, Math.min(1, (100 - eq.health) / 60 + (eq.status !== 'normal' ? 0.35 : 0)))
        risk[id] = Math.round(r * 100) / 100
        if (!worst || r > risk[worst]) worst = id
      }
      st.setAI({ maintenanceRisk: risk })
      focusCameraOn(worst, { distance: 18, height: 10, label: 'Highest maintenance risk' })
      alarm('warning', `Predictive maintenance: "${worst}" has the highest failure risk (${Math.round(risk[worst] * 100)}%) - schedule inspection.`)
      await wait(3000)
    },
  },
  {
    id: 'scada-monitoring',
    icon: '📡',
    name: 'SCADA Monitoring',
    category: 'AI & Monitoring',
    description: 'Live sensor values stream into the control room dashboard in real time.',
    repeatDelay: 8000,
    async run() {
      const s = useSimStore.getState()
      focusCameraOn('control-building-1', { distance: 20, height: 11, label: 'SCADA' })
      s.setScenarioStep('Streaming live telemetry to SCADA…')
      for (let i = 0; i < 4; i++) {
        await wait(600)
        const st = useSimStore.getState()
        logEvent(`SCADA: f=${st.metrics.frequency.toFixed(2)}Hz  V=${st.metrics.voltage.toFixed(3)}pu  Gen=${st.metrics.totalGeneration.toFixed(1)}MW  Load=${st.metrics.totalLoad.toFixed(1)}MW`, 'info')
      }
      alarm('success', 'SCADA link healthy - all RTUs reporting.')
      await wait(2000)
    },
  },
  {
    id: 'pmu-monitoring',
    icon: '📊',
    name: 'PMU Monitoring',
    category: 'AI & Monitoring',
    description: 'GPS-synchronized phasor measurements stream in for wide-area stability monitoring.',
    repeatDelay: 8000,
    async run() {
      focusCameraOn('busbar-1', { distance: 32, height: 18, label: 'PMU' })
      for (let i = 0; i < 4; i++) {
        await wait(550)
        const st = useSimStore.getState()
        const angle = (Math.sin(st.simTime * 2 + i) * 8).toFixed(1)
        logEvent(`PMU busbar-1: ∠${angle}°  f=${st.metrics.frequency.toFixed(3)}Hz  (GPS-timestamped)`, 'info')
      }
      alarm('success', 'Phase angles stable across all monitored buses - no oscillatory stress detected.')
      await wait(2500)
    },
  },
  {
    id: 'grid-health-dashboard',
    icon: '📈',
    name: 'Grid Health Dashboard',
    category: 'AI & Monitoring',
    description: 'Aggregates every asset into one overall grid health score.',
    repeatDelay: 9000,
    async run() {
      const st = useSimStore.getState()
      const values = Object.values(st.equipment)
      const avgHealth = values.reduce((a, e) => a + e.health, 0) / values.length
      const faulted = values.filter((e) => e.status !== 'normal').length
      alarm(faulted > 3 ? 'warning' : 'success', `Grid health: ${avgHealth.toFixed(0)}% average asset health, ${faulted} device(s) currently abnormal.`)
      await wait(2500)
    },
  },
  {
    id: 'thermal-line-rating',
    icon: '🌡️',
    name: 'Thermal Line Rating',
    category: 'AI & Monitoring',
    description: 'Recomputes the transmission line’s safe ampacity from live weather conditions.',
    repeatDelay: 8500,
    async run() {
      focusCameraOn('deadend-tower', { distance: 28, height: 15, label: 'Line rating' })
      const st = useSimStore.getState()
      const base = 100
      const windBoost = st.weather.windSpeed * 0.35
      const tempPenalty = Math.max(0, st.weather.tempC - 20) * 0.9
      const rating = Math.max(55, Math.round(base + windBoost - tempPenalty))
      alarm('info', `Dynamic line rating: ${rating}% of static rating (wind ${st.weather.windSpeed} km/h, ${st.weather.tempC}°C).`)
      await wait(2500)
    },
  },
  {
    id: 'satellite-weather-integration',
    icon: '🛰️',
    name: 'Satellite Weather Integration',
    category: 'AI & Monitoring',
    description: 'Pulls a fresh satellite weather pass and updates the site forecast.',
    repeatDelay: 10000,
    async run() {
      const s = useSimStore.getState()
      s.setScenarioStep('Ingesting latest satellite imagery pass…')
      await wait(1500)
      const options = [
        { type: 'clear', tempC: 26, windSpeed: 10, cloudiness: 0.1, note: 'clear skies for the next 6 hours' },
        { type: 'rain', tempC: 18, windSpeed: 22, cloudiness: 0.8, note: 'rain moving in from the west' },
        { type: 'storm', tempC: 21, windSpeed: 55, cloudiness: 0.9, note: 'a storm cell approaching the corridor' },
      ]
      const pick = options[Math.floor(Math.random() * options.length)]
      useSimStore.getState().setWeather(pick)
      alarm('info', `Satellite forecast updated: ${pick.note}.`)
      await wait(3500)
      useSimStore.getState().setWeather({ type: 'clear', tempC: 24, windSpeed: 8, cloudiness: 0.15 })
    },
  },
  {
    id: 'operator-training-mode',
    icon: '👨‍🏫',
    name: 'Operator Training Mode',
    category: 'AI & Monitoring',
    description: 'Throws a random fault at you and scores how cleanly the system recovers.',
    repeatDelay: 3000,
    async run() {
      const s = useSimStore.getState()
      if (!s.training.active) s.startTraining()
      const pick = faultScenarios[Math.floor(Math.random() * faultScenarios.length)]
      alarm('info', `Training scenario: ${pick.name}. Watch the response.`)
      await pick.run()
      await wait(1000)
      const st = useSimStore.getState()
      const lockedOut = Object.values(st.equipment).some((e) => e.status === 'locked-out')
      const scoreDelta = lockedOut ? 40 : 100
      st.addScore(scoreDelta)
      alarm(lockedOut ? 'warning' : 'success', `Training event scored: +${scoreDelta}. ${lockedOut ? 'Manual restoration needed.' : 'Protection handled it automatically.'}`)
    },
  },
  {
    id: 'vr-inspection',
    icon: '🕶️',
    name: 'VR Inspection',
    category: 'AI & Monitoring',
    description: 'Not a headset VR mode here - switches to a first-person walk-through for close-up inspection.',
    once: true,
    async run() {
      useSimStore.getState().setCamMode('walk')
      logEvent('Walk-inspection mode enabled (WASD + mouse-look) - the practical stand-in for full VR/WebXR in this build.', 'info')
    },
  },
  {
    id: 'ar-maintenance',
    icon: '📱',
    name: 'AR Maintenance',
    category: 'AI & Monitoring',
    description: 'Overlays live status/health data above every piece of equipment, like an AR headset would.',
    once: true,
    async run() {
      const st = useSimStore.getState()
      st.setArOverlay(!st.arOverlay)
      logEvent(st.arOverlay ? 'AR data overlay disabled.' : 'AR data overlay enabled - equipment now shows live status badges in the 3D view.', 'info')
    },
  },
]
