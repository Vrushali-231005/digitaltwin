import { useSimStore } from '../simStore'
import { wait, logEvent, alarm, energize, focusCameraOn } from '../simActions'

export const powerFlowScenarios = [
  {
    id: 'power-flow',
    icon: '⚡',
    name: 'Power Flow',
    category: 'Power Flow & Load',
    description: 'Animate electricity flowing from generators to consumers across the whole grid.',
    repeatDelay: 7000,
    async run() {
      const s = useSimStore.getState()
      focusCameraOn('busbar-1', { distance: 55, height: 34, label: 'Grid-wide flow' })
      logEvent('Tracing live power flow: generation → switchyard → transmission → distribution → consumers.', 'info')
      energize(['gen1-tie', 'gen2-tie', 'incoming-line', 'line-1', 'opgw-1', 'stepdown-1', 'stepdown-2', 'stepdown-3', 'stepdown-4', 'dist-feed', 'feeder-11kv', 'service'])
      s.setScenarioStep('Flow highlighted end-to-end. Watch the glowing bands travel down each conductor.')
      await wait(4000)
      alarm('success', `Delivering ${s.metrics.totalLoad.toFixed(1)} MW to consumers from ${s.metrics.totalGeneration.toFixed(1)} MW generated.`)
      await wait(2500)
    },
  },
  {
    id: 'load-balancing',
    icon: '🔄',
    name: 'Load Balancing',
    category: 'Power Flow & Load',
    description: 'Increase city demand and watch generation/flow reroute to match it.',
    repeatDelay: 8000,
    async run() {
      const s = useSimStore.getState()
      focusCameraOn('busbar-1', { distance: 40, height: 24, label: 'Load balancing' })
      logEvent('City demand rising - dispatch is increasing generation to match.', 'info')
      s.setScenarioStep('Ramping commercial + residential demand…')
      for (let i = 0; i < 6; i++) {
        await wait(500)
        const st = useSimStore.getState()
        st.setLoad('commercial', { demand: Math.min(1, st.loads.commercial.demand + 0.06) })
        st.setLoad('residential', { demand: Math.min(1, st.loads.residential.demand + 0.05) })
        st.setSource('generator1', { output: Math.min(1, st.sources.generator1.output + 0.05) })
        st.setSource('generator2', { output: Math.min(1, st.sources.generator2.output + 0.04) })
      }
      alarm('info', 'Generators ramped up to cover the higher demand - frequency held near 50 Hz.')
      await wait(2500)
    },
  },
  {
    id: 'renewable-priority-dispatch',
    icon: '🌐',
    name: 'Renewable Priority Dispatch',
    category: 'Power Flow & Load',
    description: 'Dispatch favors solar first, trimming thermal generators while renewables are available.',
    repeatDelay: 8000,
    async run() {
      const s = useSimStore.getState()
      focusCameraOn('solar-1', { distance: 26, height: 15, label: 'Renewable priority' })
      s.setScenarioStep('Merit-order dispatch: solar first, thermal trimmed to follow.')
      s.setSource('solar1', { output: Math.min(1, s.sources.solar1.output + 0.25) })
      await wait(800)
      const st = useSimStore.getState()
      const saved = st.sources.solar1.output * st.sources.solar1.capacity * 0.4
      st.setSource('generator1', { output: Math.max(0.25, st.sources.generator1.output - 0.15) })
      st.setSource('generator2', { output: Math.max(0.25, st.sources.generator2.output - 0.1) })
      alarm('success', `Renewable-priority dispatch active - thermal output cut by ≈${saved.toFixed(0)} MW while solar leads.`)
      await wait(2500)
    },
  },
  {
    id: 'demand-response',
    icon: '⚖️',
    name: 'Demand Response',
    category: 'Power Flow & Load',
    description: 'Large industrial consumers voluntarily cut load during a peak-hour signal.',
    repeatDelay: 8000,
    async run() {
      focusCameraOn('industrial-1', { distance: 22, height: 12, label: 'Demand response' })
      alarm('warning', 'Peak-hour demand-response signal issued to enrolled industrial consumers.')
      await wait(900)
      const st = useSimStore.getState()
      st.setLoad('industrial', { demand: Math.max(0.2, st.loads.industrial.demand - 0.22) })
      st.setEquipment('industrial-1', { status: 'warning' })
      alarm('success', 'Industrial Load curtailed ~22% - system peak reduced, avoided a capacity shortfall.')
      await wait(3000)
      useSimStore.getState().setEquipment('industrial-1', { status: 'normal' })
      await wait(1500)
    },
  },
  {
    id: 'industrial-load-start',
    icon: '🏭',
    name: 'Industrial Load Start',
    category: 'Power Flow & Load',
    description: 'A large motor starts up, drawing inrush current and dipping local voltage momentarily.',
    repeatDelay: 7500,
    async run() {
      const s = useSimStore.getState()
      focusCameraOn('industrial-1', { distance: 20, height: 11, label: 'Motor start' })
      s.setEquipment('industrial-1', { status: 'warning' })
      alarm('warning', 'Large motor start at Industrial Load - inrush current drawn.')
      s.setMetrics({ voltage: Math.max(0.9, s.metrics.voltage - 0.05) })
      s.setLoad('industrial', { demand: Math.min(1, s.loads.industrial.demand + 0.3) })
      await wait(1800)
      const st = useSimStore.getState()
      st.setMetrics({ voltage: 1.0 })
      st.setLoad('industrial', { demand: Math.max(0.3, st.loads.industrial.demand - 0.2) })
      st.setEquipment('industrial-1', { status: 'normal' })
      logEvent('Motor reached full speed - voltage recovered to nominal.', 'success')
      await wait(2000)
    },
  },
  {
    id: 'ev-charging-surge',
    icon: '🚗',
    name: 'EV Charging Surge',
    category: 'Power Flow & Load',
    description: 'Many EVs begin fast-charging at once, spiking demand on the distribution feeder.',
    repeatDelay: 8000,
    async run() {
      const s = useSimStore.getState()
      focusCameraOn('ev-1', { distance: 16, height: 9, label: 'EV surge' })
      s.setEquipment('ev-1', { status: 'warning' })
      alarm('warning', 'EV charging surge detected on the 11kV feeder.')
      for (let i = 0; i < 4; i++) {
        await wait(400)
        const st = useSimStore.getState()
        st.setLoad('ev', { demand: Math.min(1, st.loads.ev.demand + 0.15) })
      }
      logEvent('Feeder loading elevated but within thermal rating - no action required.', 'info')
      await wait(3000)
      const st2 = useSimStore.getState()
      st2.setEquipment('ev-1', { status: 'normal' })
      st2.setLoad('ev', { demand: Math.max(0.2, st2.loads.ev.demand - 0.3) })
      await wait(1500)
    },
  },
  {
    id: 'residential-peak-load',
    icon: '🏠',
    name: 'Residential Peak Load',
    category: 'Power Flow & Load',
    description: 'Evening demand spike as neighborhoods get home and switch on appliances.',
    repeatDelay: 7500,
    async run() {
      focusCameraOn('residential-1', { distance: 24, height: 13, label: 'Evening peak' })
      alarm('info', 'Evening residential peak beginning across the distribution area.')
      for (let i = 0; i < 5; i++) {
        await wait(400)
        const st = useSimStore.getState()
        st.setLoad('residential', { demand: Math.min(1, st.loads.residential.demand + 0.1) })
      }
      logEvent('Residential demand at evening peak - generation dispatch tracking normally.', 'success')
      await wait(2000)
    },
  },
  {
    id: 'energy-trading',
    icon: '💰',
    name: 'Energy Trading',
    category: 'Power Flow & Load',
    description: 'Power is exported to (or imported from) the wider grid over the transmission tie.',
    repeatDelay: 8000,
    async run() {
      const s = useSimStore.getState()
      focusCameraOn('deadend-tower', { distance: 34, height: 20, label: 'Energy trading' })
      const exporting = s.metrics.importExport >= 0
      s.setScenarioStep(exporting ? 'Selling surplus power to the regional market…' : 'Importing power to cover a local shortfall…')
      useSimStore.getState().setEdge('line-1', { flowDir: exporting ? 1 : -1 })
      useSimStore.getState().setEdge('opgw-1', { flowDir: exporting ? 1 : -1 })
      await wait(2500)
      alarm('success', exporting ? 'Exporting surplus generation over the 220kV tie - trading revenue accrues.' : 'Importing power over the 220kV tie to cover local demand.')
      await wait(2500)
    },
  },
]
