import {
  AISLE_CENTER_XS,
  DOCK_ZONE_X,
  RACK_ROWS_X,
  RACK_ROW,
  MID_GAP_HALF_WIDTH,
  BUILDING,
  DOCK_DOOR_Z,
  EMERGENCY_EXIT_POINT,
} from '../data/layout';

// Anything left of the dock zone is inside the racking field and can only
// be entered/crossed via an aisle centerline; the dock zone and everything
// past it (yard) is open floor, clear at any Z (see layout.js).
function isOpenFloor(x) {
  return x >= DOCK_ZONE_X[0];
}

function nearestAisleX(x) {
  return AISLE_CENTER_XS.reduce((best, ax) => (Math.abs(ax - x) < Math.abs(best - x) ? ax : best));
}

// For rack row `rowIndex` (in RACK_ROWS_X order), the aisle/dock-edge X a
// worker must approach a given face (0 = west/-X face, 2 = east/+X face —
// matching Racking.jsx's side numbering) from without clipping through the
// row's uprights and stock. The outward/back face of the westmost row has
// no aisle behind it at all, so it returns null (no safe approach); every
// other face borders either an aisle centerline or, for the eastmost row's
// far side, the open dock zone.
function rowApproachX(rowIndex, side) {
  if (side === 2) {
    return rowIndex < RACK_ROWS_X.length - 1 ? AISLE_CENTER_XS[rowIndex] : DOCK_ZONE_X[0];
  }
  return rowIndex > 0 ? AISLE_CENTER_XS[rowIndex - 1] : null;
}

// Ground-level bay slots on both faces of every rack row, aligned to the
// same bay grid the decorative racking uses (see Racking.jsx: bayWidth
// spacing, depth*0.55 offset off the row centerline). Lets a placed crate
// snap into a real bay instead of floating in the aisle, and tells the
// carrying worker which aisle to route through to reach it.
export const RACK_SLOTS = (() => {
  const { length, bays, bayWidth, depth } = RACK_ROW;
  const start = -length / 2 + bayWidth / 2;
  const slots = [];
  RACK_ROWS_X.forEach((rowX, rowIndex) => {
    for (let i = 0; i < bays; i++) {
      const z = start + i * bayWidth;
      if (Math.abs(z) < MID_GAP_HALF_WIDTH) continue; // mid-row walkway bay, left empty
      [0, 2].forEach((side) => {
        const approachX = rowApproachX(rowIndex, side);
        if (approachX === null) return; // no safe lane to this face
        const x = rowX + (side === 0 ? -depth * 0.55 : depth * 0.55);
        slots.push({ x, z, rowX, side, approachX });
      });
    }
  });
  return slots;
})();

const RACK_CAPTURE_X = RACK_ROW.depth + 0.6;

// Nearest bay slot to a raw click, if the click landed on or near a rack
// row's footprint; null when it's out in the open and should just use the
// regular floor snap.
function nearestRackSlot(x, z) {
  const rowX = RACK_ROWS_X.find((rx) => Math.abs(x - rx) <= RACK_CAPTURE_X);
  if (rowX === undefined) return null;
  const side = x < rowX ? 0 : 2;
  const onFace = RACK_SLOTS.filter((s) => s.rowX === rowX && s.side === side);
  if (onFace.length === 0) return null;
  return onFace.reduce((best, s) => (Math.abs(s.z - z) < Math.abs(best.z - z) ? s : best));
}

// Snaps an arbitrary click point to somewhere guaranteed reachable without
// clipping through a rack: a click on or near a rack row snaps onto that
// row's nearest bay slot (proper bay-width/side alignment); anything else
// inside the racking field snaps onto the nearest aisle centerline (Z is
// kept — travel along a fixed aisle X is always safe); points at or beyond
// the dock zone are left as clicked (open floor at any Z there).
export function snapToFloor(x, z) {
  const slot = nearestRackSlot(x, z);
  if (slot) return [slot.x, 0, slot.z];
  const snappedX = isOpenFloor(x) ? x : nearestAisleX(x);
  return [snappedX, 0, z];
}

function same(a, b) {
  return Math.abs(a[0] - b[0]) < 1e-3 && Math.abs(a[2] - b[2]) < 1e-3;
}

function dedupe(points) {
  const route = [points[0]];
  for (let i = 1; i < points.length; i++) {
    if (!same(route[route.length - 1], points[i])) route.push(points[i]);
  }
  return route;
}

// The X a worker must actually be traveling along Z at to safely reach
// (x, z): itself, if it's already open floor, sits exactly on an aisle
// centerline, or is a known rack bay slot (in which case the *aisle* that
// serves that slot is returned, not the slot's own X); otherwise the
// nearest aisle centerline, which covers arbitrary/mid-transit points such
// as a patrol worker interrupted mid cross-aisle-band X-leg.
function approachXFor(x, z) {
  if (isOpenFloor(x)) return x;
  if (AISLE_CENTER_XS.some((ax) => Math.abs(ax - x) < 1e-3)) return x;
  const slot = RACK_SLOTS.find((s) => Math.abs(s.x - x) < 0.05 && Math.abs(s.z - z) < 0.05);
  if (slot) return slot.approachX;
  return nearestAisleX(x);
}

// The dock wall (building maxX) only has three gaps (DOCK_DOOR_Z); a direct
// line between an interior dock-zone point and an exterior yard point would
// clip solid wall, so route such a crossing through whichever door is
// closest to the trip instead.
function openFloorWaypoints(a, b) {
  const fInside = a[0] < BUILDING.maxX;
  const tInside = b[0] < BUILDING.maxX;
  if (fInside === tInside) return [];
  const midZ = (a[2] + b[2]) / 2;
  const doorZ = DOCK_DOOR_Z.reduce((best, dz) =>
    Math.abs(dz - midZ) < Math.abs(best - midZ) ? dz : best
  );
  return [[BUILDING.maxX, 0, doorZ]];
}

// Builds a safe route between two arbitrary (already-snapped) floor points.
// A direct line is safe — and much more natural-looking — whenever both
// points sit on the same side of the dock wall in the open dock/yard floor,
// or share an aisle/rack-approach centerline. Crossing between racking
// aisles, or between racking and the open floor, needs a detour through the
// z=0 mid-rack walkway; crossing between the interior dock zone and the
// exterior yard needs a detour through the nearest dock door — both are
// single-axis-at-a-time moves that never clip a wall or rack.
export function buildRoute(from, to) {
  const [fx, , fz] = from;
  const [tx, , tz] = to;
  const fAX = approachXFor(fx, fz);
  const tAX = approachXFor(tx, tz);
  const bothOpen = isOpenFloor(fAX) && isOpenFloor(tAX);
  const sameAisle = Math.abs(fAX - tAX) < 1e-3;

  const points = [from, [fAX, 0, fz]];
  if (bothOpen) {
    points.push(...openFloorWaypoints([fAX, 0, fz], [tAX, 0, tz]));
  } else if (!sameAisle) {
    points.push([fAX, 0, 0], [tAX, 0, 0]);
  }
  points.push([tAX, 0, tz], to);
  return dedupe(points);
}

// Builds a safe route from a LIVE (possibly mid-stride) position out to an
// evacuation gather point. Patrol workers can be interrupted mid cross-
// aisle-band X-leg, where the current X sits between two aisles and isn't
// itself a legal Z-travel lane — approachXFor corrects that before the
// worker drops down the z=0 corridor and heads out the Emergency Exit gate.
export function buildEvacRoute(curX, curZ, gatherPoint) {
  const points = [[curX, 0, curZ]];
  if (Math.abs(curZ) > 0.05) {
    const safeX = approachXFor(curX, curZ);
    if (Math.abs(safeX - curX) > 0.05) points.push([safeX, 0, curZ]);
    points.push([safeX, 0, 0]);
  }
  points.push([EMERGENCY_EXIT_POINT[0], 0, 0]);
  points.push(gatherPoint);
  return dedupe(points);
}

// Reverse trip: from a gather point (fixed X at the gate, spread along Z so
// evacuees don't stack on arrival) back to a patrol/home waypoint.
export function buildReturnRoute(curX, curZ, home) {
  return dedupe([
    [curX, 0, curZ],
    [curX, 0, 0],
    [home[0], 0, 0],
    home,
  ]);
}
