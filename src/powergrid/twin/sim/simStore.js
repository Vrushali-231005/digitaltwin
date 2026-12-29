import { create } from 'zustand'

// Nominal capacities (MW) - used to turn 0..1 dispatch levels into numbers
// the dashboard can show, and to compute how "loaded" each flow edge looks.
export const CAPACITY = {
  generator1: 60,
  generator2: 60,
  solar1: 12,
  bess1: 4,
  residential: 18,
  commercial: 14,
  industrial: 22,
  ev: 6,
}

const initialSources = {
  generator1: { output: 0.22, capacity: CAPACITY.generator1, status: 'normal', online: true },
  generator2: { output: 0.18, capacity: CAPACITY.generator2, status: 'normal', online: true },
  solar1: { output: 0.55, capacity: CAPACITY.solar1, status: 'normal', online: true },
  bess1: { output: 0, capacity: CAPACITY.bess1, status: 'normal', online: true, soc: 0.62 }, // soc: state of charge 0..1, output can be negative (charging)
}

const initialLoads = {
  residential: { demand: 0.45, capacity: CAPACITY.residential },
  commercial: { demand: 0.55, capacity: CAPACITY.commercial },
  industrial: { demand: 0.6, capacity: CAPACITY.industrial },
  ev: { demand: 0.2, capacity: CAPACITY.ev },
}

const initialEdges = {
  'line-1': { energized: true, flowDir: 1, loadFactor: 0.5 },
  'opgw-1': { energized: true, flowDir: 1, loadFactor: 0.1 },
  'incoming-line': { energized: true, flowDir: 1, loadFactor: 0.5 },
  'gen1-tie': { energized: true, flowDir: 1, loadFactor: 0.6 },
  'gen2-tie': { energized: true, flowDir: 1, loadFactor: 0.55 },
  'stepdown-1': { energized: true, flowDir: 1, loadFactor: 0.5 },
  'stepdown-2': { energized: true, flowDir: 1, loadFactor: 0.5 },
  'stepdown-3': { energized: true, flowDir: 1, loadFactor: 0.5 },
  'stepdown-4': { energized: true, flowDir: 1, loadFactor: 0.5 },
  'dist-feed': { energized: true, flowDir: 1, loadFactor: 0.55 },
  'feeder-11kv': { energized: true, flowDir: 1, loadFactor: 0.5 },
  service: { energized: true, flowDir: 1, loadFactor: 0.4 },
  bess: { energized: true, flowDir: 1, loadFactor: 0.1 },
  solar: { energized: true, flowDir: 1, loadFactor: 0.5 },
}

const initialEquipment = {}
for (const id of [
  'deadend-tower',
  'line-tower-1',
  'line-tower-2',
  'line-tower-3',
  'line-tower-4',
  'line-tower-5',
  'transmission-line-1',
  'opgw-1',
  'busbar-1',
  'busbar-2',
  'stepdown-1',
  'stepdown-2',
  'stepdown-3',
  'stepdown-4',
  'stepdown-dist-1',
  'stepup-1',
  'stepup-2',
  'generator-1',
  'generator-2',
  'solar-1',
  'bess-1',
  'dieselgen-1',
  'capbank-1',
  'reactor-1',
  'svc-1',
  'statcom-1',
  'rmu-1',
  'recloser-1',
  'sectionalizer-1',
  'control-building-1',
  'cctv-1',
  'fireprotection-1',
  'residential-1',
  'residential-2',
  'commercial-1',
  'industrial-1',
  'ev-1',
  ...Array.from({ length: 8 }, (_, i) => `breaker-bay${i}`),
  ...Array.from({ length: 8 }, (_, i) => `isolator-bay${i}`),
]) {
  initialEquipment[id] = { status: 'normal', health: 96 + Math.random() * 4, temp: 45 }
}

const initialState = {
  running: true,
  speed: 1,
  simTime: 0,

  metrics: {
    frequency: 50.0,
    voltage: 1.0,
    totalGeneration: 0,
    totalLoad: 0,
    importExport: 0, // + = importing from external grid, - = exporting
    lineLoading: 0.5,
  },

  sources: initialSources,
  loads: initialLoads,
  edges: initialEdges,
  equipment: initialEquipment,

  weather: { type: 'clear', windSpeed: 8, tempC: 24, cloudiness: 0.3 },
  security: { alertLevel: 'normal' },

  alarms: [],
  log: [{ id: 'l0', message: 'CAMEX 3D Twin simulation engine online.', severity: 'info', time: 0 }],

  activeScenarioId: null,
  scenarioLabel: null,
  scenarioStep: null,
  scenarioRunToken: 0,

  training: { active: false, score: 0, events: 0, startTime: 0 },

  effects: {
    lightning: null, // { targetId, at }
    sparks: [], // [{id, position, at}]
    fire: {}, // { [equipmentId]: intensity }
    smoke: {}, // { [equipmentId]: intensity }
    flood: null, // { targetId, level }
    drone: null, // { active, targetId }
    truck: null, // { active, targetId }
  },

  ai: {
    forecastNextHour: null,
    maintenanceRisk: {}, // { [equipmentId]: 0..1 }
    recommendation: null,
  },

  camMode: 'orbit', // 'orbit' | 'walk'
  arOverlay: false,

  cameraFocus: null, // { position:[x,y,z], target:[x,y,z], label } - drives CameraDirector
  droneReport: null, // { targetId, label, health, temp, findings:[...], at }
}

let logSeq = 1
let sparkSeq = 0

export const useSimStore = create((set, get) => ({
  ...initialState,

  tick: (dt) => set((s) => ({ simTime: s.simTime + dt })),

  setRunning: (running) => set({ running }),
  setSpeed: (speed) => set({ speed }),

  setMetrics: (patch) => set((s) => ({ metrics: { ...s.metrics, ...patch } })),

  setSource: (key, patch) => set((s) => ({ sources: { ...s.sources, [key]: { ...s.sources[key], ...patch } } })),
  setLoad: (key, patch) => set((s) => ({ loads: { ...s.loads, [key]: { ...s.loads[key], ...patch } } })),

  setEdge: (id, patch) => set((s) => ({ edges: { ...s.edges, [id]: { ...(s.edges[id] ?? { energized: true, flowDir: 1, loadFactor: 0.5 }), ...patch } } })),
  setEdges: (ids, patch) =>
    set((s) => {
      const edges = { ...s.edges }
      for (const id of ids) edges[id] = { ...(edges[id] ?? { energized: true, flowDir: 1, loadFactor: 0.5 }), ...patch }
      return { edges }
    }),

  setEquipment: (id, patch) =>
    set((s) => ({ equipment: { ...s.equipment, [id]: { ...(s.equipment[id] ?? { status: 'normal', health: 100, temp: 40 }), ...patch } } })),
  setEquipmentMany: (ids, patch) =>
    set((s) => {
      const equipment = { ...s.equipment }
      for (const id of ids) equipment[id] = { ...(equipment[id] ?? { status: 'normal', health: 100, temp: 40 }), ...patch }
      return { equipment }
    }),

  setWeather: (patch) => set((s) => ({ weather: { ...s.weather, ...patch } })),
  setSecurity: (patch) => set((s) => ({ security: { ...s.security, ...patch } })),

  addAlarm: (severity, message) =>
    set((s) => ({ alarms: [{ id: `a${logSeq++}`, severity, message, time: s.simTime }, ...s.alarms].slice(0, 6) })),
  clearAlarms: () => set({ alarms: [] }),

  addLog: (message, severity = 'info') =>
    set((s) => ({ log: [{ id: `l${logSeq++}`, message, severity, time: s.simTime }, ...s.log].slice(0, 60) })),

  setEffects: (patch) => set((s) => ({ effects: { ...s.effects, ...patch } })),
  triggerLightning: (targetId) => {
    set((s) => ({ effects: { ...s.effects, lightning: { targetId, at: s.simTime } } }))
    setTimeout(() => set((s) => ({ effects: { ...s.effects, lightning: null } })), 350)
  },
  spawnSpark: (position) => {
    const id = `sp${sparkSeq++}`
    set((s) => ({ effects: { ...s.effects, sparks: [...s.effects.sparks, { id, position, at: get().simTime }] } }))
    setTimeout(() => set((s) => ({ effects: { ...s.effects, sparks: s.effects.sparks.filter((x) => x.id !== id) } })), 900)
  },
  setFire: (equipmentId, intensity) =>
    set((s) => ({ effects: { ...s.effects, fire: { ...s.effects.fire, [equipmentId]: intensity } } })),
  clearFire: (equipmentId) =>
    set((s) => {
      const fire = { ...s.effects.fire }
      delete fire[equipmentId]
      return { effects: { ...s.effects, fire } }
    }),
  setSmoke: (equipmentId, intensity) =>
    set((s) => ({ effects: { ...s.effects, smoke: { ...s.effects.smoke, [equipmentId]: intensity } } })),
  clearSmoke: (equipmentId) =>
    set((s) => {
      const smoke = { ...s.effects.smoke }
      delete smoke[equipmentId]
      return { effects: { ...s.effects, smoke } }
    }),
  setFlood: (flood) => set((s) => ({ effects: { ...s.effects, flood } })),
  setDrone: (drone) => set((s) => ({ effects: { ...s.effects, drone } })),
  setTruck: (truck) => set((s) => ({ effects: { ...s.effects, truck } })),

  setAI: (patch) => set((s) => ({ ai: { ...s.ai, ...patch } })),

  setCamMode: (camMode) => set({ camMode }),
  setArOverlay: (arOverlay) => set({ arOverlay }),

  setCameraFocus: (cameraFocus) => set({ cameraFocus }),
  clearCameraFocus: () => set({ cameraFocus: null }),
  setDroneReport: (droneReport) => set({ droneReport }),

  startScenario: (id, label) =>
    set((s) => ({ activeScenarioId: id, scenarioLabel: label, scenarioStep: 'starting…', scenarioRunToken: s.scenarioRunToken + 1 })),
  setScenarioStep: (scenarioStep) => set({ scenarioStep }),
  endScenario: () => set({ activeScenarioId: null, scenarioLabel: null, scenarioStep: null }),
  // user-initiated stop: bumps the token so every in-flight `wait()` in the
  // running scenario's loop rejects and the loop unwinds on its own.
  stopScenario: () =>
    set((s) => ({
      activeScenarioId: null,
      scenarioLabel: null,
      scenarioStep: null,
      scenarioRunToken: s.scenarioRunToken + 1,
      cameraFocus: null,
    })),

  startTraining: () => set({ training: { active: true, score: 0, events: 0, startTime: get().simTime } }),
  stopTraining: () => set((s) => ({ training: { ...s.training, active: false } })),
  addScore: (delta) => set((s) => ({ training: { ...s.training, score: Math.max(0, s.training.score + delta), events: s.training.events + 1 } })),

  reset: () =>
    set((s) => ({
      ...initialState,
      sources: JSON.parse(JSON.stringify(initialSources)),
      loads: JSON.parse(JSON.stringify(initialLoads)),
      edges: JSON.parse(JSON.stringify(initialEdges)),
      equipment: JSON.parse(JSON.stringify(initialEquipment)),
      log: [{ id: `l${logSeq++}`, message: 'System reset to normal operation.', severity: 'info', time: 0 }],
      // monotonic bump (never reuse a token) so any in-flight `wait()` from
      // whatever scenario loop was running rejects and stops for good.
      scenarioRunToken: s.scenarioRunToken + 1,
    })),
}))
