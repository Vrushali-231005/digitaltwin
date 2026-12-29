// Master site plan - single source of truth for where everything sits.
// Layout: [Generation area] -- tie --> [Main 220kV Switchyard] -- feeder --> [Distribution substation]
// with a transmission line corridor running north out of the switchyard.
export const WORLD_SIZE = 900

// ---- Main switchyard (220 kV, double busbar) ----
export const FENCE = { minX: -95, maxX: 95, minZ: 18, maxZ: 158 }
export const PAD = { minX: -93, maxX: 93, minZ: 20, maxZ: 156 }
export const GATE = { x: 0, z: FENCE.maxZ }

export const BUS1_Z = 50
export const BUS2_Z = 95
export const BAY_X = [-77, -55, -33, -11, 11, 33, 55, 77]
export const BAY_Z = (BUS1_Z + BUS2_Z) / 2

export const TRANSFORMER_ROW_Z = 128
export const TRANSFORMER_X = [-33, -11, 11, 33]
export const CAPBANK_X = 55
export const REACTOR_X = 68

// ---- Transmission corridor (incoming line, north of the yard) ----
export const LINE_X = -77
export const DEADEND_Z = FENCE.minZ
export const LINE_TOWER_Z = [-55, -135, -215, -295, -375]

export const DEADEND_CONFIG = {
  baseHalf: 2.6,
  topHalf: 0.4,
  bodyHeight: 13,
  peakHeight: 16,
  panels: 7,
  armY: 11,
  armLen: 3.6,
  armY2: 14.4,
  armLen2: 1.6,
  memberT: 0.09,
}

// ---- Generation area (west of the switchyard) ----
export const GEN_FENCE = { minX: -232, maxX: -112, minZ: 42, maxZ: 142 }
export const GEN_PAD = { minX: -230, maxX: -114, minZ: 44, maxZ: 140 }
export const GEN_TIE_X = -55

// ---- Distribution substation (east of the switchyard) ----
export const DIST_FENCE = { minX: 112, maxX: 212, minZ: 42, maxZ: 122 }
export const DIST_PAD = { minX: 114, maxX: 210, minZ: 44, maxZ: 120 }
export const FEEDER_BAY_X = 77

export const ROAD_START = { x: 0, z: WORLD_SIZE / 2 - 30 }
