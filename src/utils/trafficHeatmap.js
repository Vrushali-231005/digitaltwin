// Shared traffic-density grid for the "Warehouse Heatmap" simulation.
// A single module-level grid so every mover (patrol workers, the relocation
// worker, the forklift fleet) can record a visit each frame regardless of
// whether the heatmap overlay is currently toggled on — the overlay is just
// a visualization of data that's always being collected, so turning it on
// shows real accumulated history instead of resetting to a blank slate.
import { BUILDING, YARD } from '../data/layout';

const CELL_SIZE = 2; // meters per grid cell

const minX = Math.min(BUILDING.minX, YARD.minX) - 2;
const maxX = Math.max(BUILDING.maxX, YARD.maxX) + 2;
const minZ = Math.min(BUILDING.minZ, YARD.minZ) - 2;
const maxZ = Math.max(BUILDING.maxZ, YARD.maxZ) + 2;
const cols = Math.ceil((maxX - minX) / CELL_SIZE);
const rows = Math.ceil((maxZ - minZ) / CELL_SIZE);

export const HEATMAP_BOUNDS = { minX, maxX, minZ, maxZ, cols, rows, cellSize: CELL_SIZE };

const grid = new Float32Array(cols * rows);

// Foot/forklift traffic decays slowly so the map reflects recent activity
// rather than growing forever and washing out into a single saturated
// blob — pick-frequency bumps (see recordPick) decay at the same rate but
// start from a much larger amount, so racks that get picked stay "hot"
// noticeably longer than a forklift just passing through.
const DECAY_PER_SECOND = 0.06;

export function recordVisit(x, z, amount = 1) {
  if (x < minX || x >= maxX || z < minZ || z >= maxZ) return;
  const cx = Math.floor((x - minX) / CELL_SIZE);
  const cz = Math.floor((z - minZ) / CELL_SIZE);
  grid[cz * cols + cx] += amount;
}

// A rack pick/put-away is a much stronger, more meaningful signal than a
// body just walking through, so it gets a bigger one-time bump.
export function recordPick(x, z) {
  recordVisit(x, z, 40);
}

export function decayHeat(delta) {
  const factor = Math.max(0, 1 - DECAY_PER_SECOND * delta);
  for (let i = 0; i < grid.length; i++) {
    if (grid[i] > 0.001) grid[i] *= factor;
    else if (grid[i] !== 0) grid[i] = 0;
  }
}

export function getHeatGrid() {
  return grid;
}

// blue -> green -> yellow -> orange -> red, by normalized intensity 0..1
const STOPS = [
  [0, [37, 99, 235]],
  [0.3, [22, 163, 74]],
  [0.55, [234, 179, 8]],
  [0.78, [249, 115, 22]],
  [1, [220, 38, 38]],
];

export function heatColor(t) {
  const v = Math.max(0, Math.min(1, t));
  for (let i = 0; i < STOPS.length - 1; i++) {
    const [t0, c0] = STOPS[i];
    const [t1, c1] = STOPS[i + 1];
    if (v >= t0 && v <= t1) {
      const f = (v - t0) / (t1 - t0 || 1);
      return [
        Math.round(c0[0] + (c1[0] - c0[0]) * f),
        Math.round(c0[1] + (c1[1] - c0[1]) * f),
        Math.round(c0[2] + (c1[2] - c0[2]) * f),
      ];
    }
  }
  return STOPS[STOPS.length - 1][1];
}
