// Master layout for the CAMEX 3D TWIN warehouse.
// World units are meters.
//
// Movement-safety rules baked into every path below (see usePathFollower):
//  - Traveling along Z at a fixed aisle-center X is ALWAYS safe — aisles are
//    kept clear of racks along their entire length.
//  - Traveling along X at a fixed Z is ONLY safe when |z| > RACK_ROW.length/2
//    (the cross-aisle bands at the front/back of the racking, beyond where
//    any rack extends), OR when |z| < MID_GAP_HALF_WIDTH (the walkway cut
//    through the middle of every rack row), OR when the whole X-range stays
//    inside the open dock staging zone / yard (x > lastRackRowX + clearance),
//    where there is no racking at any Z.
// Every waypoint list below only ever moves one axis at a time and only
// switches axes at a legal point, so nothing clips through racks or walls.

export const BUILDING = {
  minX: -40,
  maxX: 20,
  minZ: -30,
  maxZ: 30,
  height: 10,
  wallThickness: 0.3,
};

export const YARD = {
  minX: 20,
  maxX: 52,
  minZ: -30,
  maxZ: 30,
};

// Rack rows run along Z, spaced along X. Each row is double-sided racking.
export const RACK_ROWS_X = [-36, -28, -20, -12, -4, 4];
export const RACK_ROW = {
  length: 42, // along Z (leaves clear cross-aisle bands beyond |z|=21)
  bays: 14,
  levels: 3,
  bayWidth: 3,
  levelHeight: 2.1,
  depth: 1.1, // per side
};

// Midpoints between consecutive rack rows — always-safe travel lanes.
export const AISLE_CENTER_XS = [-32, -24, -16, -8, 0];

// Cross-partition cut through the middle of every rack row (a bay is left
// empty on each side of z=0), opening a walkway that lets people and stock
// cross the whole width of the racking without detouring to the front/back
// cross-aisle bands. |z| < MID_GAP_HALF_WIDTH is clear of racking in every
// row, for any X within (and a bit beyond) the racking footprint.
export const MID_GAP_HALF_WIDTH = 3;

// Open staging area between the last rack row and the dock wall (no racking
// at any Z here), plus the cross-aisle bands beyond the rack ends.
export const DOCK_ZONE_X = [5, 19]; // clear floor, any Z
export const CROSS_AISLE_Z = 24; // |z| beyond this is clear of all racking

// Worker patrol loops: each uses two adjacent aisles + the front/back
// cross-aisle bands, so every leg is a pure single-axis move through clear
// space. [x, y, z] waypoints, looped.
export const WORKER_PATHS = [
  [
    [-32, 0, -24],
    [-32, 0, 24],
    [-24, 0, 24],
    [-24, 0, -24],
  ],
  [
    [-16, 0, -24],
    [-16, 0, 24],
    [-8, 0, 24],
    [-8, 0, -24],
  ],
  [
    [0, 0, -24],
    [0, 0, 24],
    [12, 0, 24],
    [12, 0, -24],
  ],
  // Straight across through the new mid-rack walkway (z=0), crossing every
  // aisle and rack row in one single-axis move, then out into the dock zone.
  [
    [-32, 0, 0],
    [10, 0, 0],
  ],
];

// Forklift routes: aisle -> cross-aisle band -> dock staging lane -> out a
// dock door -> yard staging point, and back. Every leg is single-axis and
// the X-through-door leg only happens along a Z that lines up with a door
// gap while X stays inside the clear dock/yard zone.
export const FORKLIFT_PATHS = [
  [
    [-16, 0, -24],
    [16, 0, -24],
    [16, 0, -15],
    [30, 0, -15],
    [16, 0, -15],
    [16, 0, -24],
  ],
  [
    [0, 0, 24],
    [14, 0, 24],
    [14, 0, 15],
    [32, 0, 15],
    [14, 0, 15],
    [14, 0, 24],
  ],
];

// Excavator (material handler) works a fixed pad in the yard, well clear of
// the containers and the building wall — it only rotates/swings in place.
export const EXCAVATOR_POSITION = [42, 0, -22];

// Shipping container yard grid positions [x, z, rotationDeg, colorHex]
export const CONTAINERS = [
  [44, -8, 0, '#1e5f8a'],
  [44, -1, 0, '#b3401f'],
  [44, 6, 0, '#1e5f8a'],
  [44, 13, 0, '#2f7d4f'],
  [37, 20, 90, '#c9962b'],
  [44, 20, 0, '#7a2e2e'],
  [30, -20, 0, '#2f7d4f'],
  [30, -13, 0, '#1e5f8a'],
];

export const DOCK_DOOR_Z = [-15, 0, 15];
export const DOCK_DOOR_WIDTH = 4;

// Emergency exit gate cut into the middle of the back wall (minX side),
// aligned with the mid-rack walkway (z=0) so every part of the warehouse
// can reach it via the same always-safe corridor the patrol and evacuation
// routes already use: travel to z=0 at the current aisle X, then travel
// along z=0 straight to the gate.
export const EMERGENCY_EXIT_Z = 0;
export const EMERGENCY_EXIT_WIDTH = 4;
// Outdoor gather point just beyond the back wall — clear of the building
// and short of the perimeter fence (fenceMinX = minX - 14).
export const EMERGENCY_EXIT_POINT = [BUILDING.minX - 6, 0, EMERGENCY_EXIT_Z];

// One gather slot per evacuee, spread along the wall outside the gate so
// workers converging on the exit at the same time don't all pile onto the
// exact same coordinate (which reads as overlapping/duplicate people).
export const EVAC_GATHER_POINTS = [0, -1.6, 1.6, -3.2, 3.2, -4.8].map((dz) => [
  EMERGENCY_EXIT_POINT[0],
  0,
  EMERGENCY_EXIT_POINT[2] + dz,
]);

// --- Outer environment: perimeter fence, access road, distant skyline ---
export const SITE = {
  fenceMinX: BUILDING.minX - 14,
  fenceMaxX: YARD.maxX + 14,
  fenceMinZ: BUILDING.minZ - 14,
  fenceMaxZ: BUILDING.maxZ + 14,
};

export const GROUND_RADIUS = 260;

// Distant low-poly skyline blocks, kept well outside the fenced site.
export const CITY_BUILDINGS = (() => {
  const blocks = [];
  let seed = 42;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  // North & south skyline bands
  for (const zBand of [-1, 1]) {
    for (let i = 0; i < 14; i++) {
      const x = -170 + i * 26 + rand() * 10;
      const z = zBand * (SITE.fenceMaxZ + 40 + rand() * 60);
      const w = 8 + rand() * 10;
      const d = 8 + rand() * 10;
      const h = 10 + rand() * 40;
      blocks.push({ x, z, w, d, h, hue: Math.floor(rand() * 360) });
    }
  }
  // East skyline band (behind the yard)
  for (let i = 0; i < 10; i++) {
    const x = SITE.fenceMaxX + 40 + rand() * 60;
    const z = -140 + i * 30 + rand() * 10;
    const w = 8 + rand() * 10;
    const d = 8 + rand() * 10;
    const h = 10 + rand() * 45;
    blocks.push({ x, z, w, d, h, hue: Math.floor(rand() * 360) });
  }
  return blocks;
})();

export const TREES = (() => {
  const trees = [];
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let i = 0; i < 40; i++) {
    const angle = rand() * Math.PI * 2;
    const radius = 90 + rand() * 90;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    // keep clear of the fenced site rectangle
    if (
      x > SITE.fenceMinX - 6 &&
      x < SITE.fenceMaxX + 6 &&
      z > SITE.fenceMinZ - 6 &&
      z < SITE.fenceMaxZ + 6
    ) {
      continue;
    }
    trees.push({ x, z, scale: 0.8 + rand() * 0.6 });
  }
  return trees;
})();

export const PARKING_SPOTS = (() => {
  const spots = [];
  const startX = BUILDING.minX + 6;
  for (let i = 0; i < 8; i++) {
    spots.push({ x: startX + i * 3.2, z: BUILDING.minZ - 10 });
  }
  return spots;
})();
