import { useRef } from 'react';
import * as THREE from 'three';
import { EVAC_GATHER_POINTS } from '../data/layout';
import { buildEvacRoute, buildReturnRoute } from './warehouseRoute';

function face(object, from, to) {
  const dir = new THREE.Vector3().subVectors(to, from);
  if (dir.lengthSq() > 0.0001) {
    object.rotation.y = Math.atan2(dir.x, dir.z);
  }
}

function freshPatrol(path) {
  return {
    segment: 0,
    t: 0,
    from: new THREE.Vector3(...path[0]),
    to: new THREE.Vector3(...path[1 % path.length]),
  };
}

// Drives a worker along its normal looping patrol path, but when `evacuate`
// flips true it breaks off and runs to its own gather slot (see
// EVAC_GATHER_POINTS in layout.js — `gatherIndex` picks which one) via
// buildEvacRoute (x corrected onto a safe lane if interrupted mid cross-
// aisle-band leg, then to z=0, then out the Emergency Exit gate — the same
// always-safe corridor pattern used by the hand-authored paths in
// layout.js). When `evacuate` flips back false it walks buildReturnRoute
// back to its patrol start, then resumes patrolling.
//
// Returns a `tick(object, delta)` function that reports whether the object
// actually moved this frame — callers use that to freeze the walk animation
// once a worker arrives and stands still, instead of looping the walk cycle
// in place forever.
export function useWorkerBehavior(path, speed, evacuate, gatherIndex = 0) {
  const mode = useRef('patrol'); // 'patrol' | 'evacuating' | 'returning'
  const patrol = useRef(freshPatrol(path));
  const leg = useRef(null);
  const exitPoint = EVAC_GATHER_POINTS[gatherIndex % EVAC_GATHER_POINTS.length];

  function tick(object, delta) {
    if (evacuate && mode.current === 'patrol') {
      const cur = object.position;
      const points = buildEvacRoute(cur.x, cur.z, exitPoint).map((p) => new THREE.Vector3(...p));
      leg.current = { idx: 0, t: 0, points };
      mode.current = 'evacuating';
    } else if (!evacuate && mode.current === 'evacuating') {
      const cur = object.position;
      const points = buildReturnRoute(cur.x, cur.z, path[0]).map((p) => new THREE.Vector3(...p));
      leg.current = { idx: 0, t: 0, points };
      mode.current = 'returning';
    }

    if (mode.current === 'evacuating' || mode.current === 'returning') {
      const L = leg.current;
      const a = L.points[L.idx];
      const b = L.points[L.idx + 1];
      if (!b) {
        if (mode.current === 'returning') {
          mode.current = 'patrol';
          patrol.current = freshPatrol(path);
          return true; // hand off to patrol movement next tick
        }
        return false; // arrived at the gather point: stand still, freeze the walk cycle
      }
      const runSpeed = mode.current === 'evacuating' ? speed * 3.6 : speed * 1.8;
      const segLen = a.distanceTo(b) || 0.0001;
      L.t += (runSpeed * delta) / segLen;
      if (L.t >= 1) {
        // Snap exactly to the waypoint before advancing — resetting `t` to 0
        // first and then lerping with it would put the worker back at the
        // start of the segment instead of the end, and on the final leg
        // there's no following frame to correct that drift, so the worker
        // would park short of the target forever instead of arriving.
        object.position.set(b.x, b.y, b.z);
        face(object, a, b);
        L.t = 0;
        L.idx += 1;
        return true;
      }
      const pos = new THREE.Vector3().lerpVectors(a, b, L.t);
      object.position.set(pos.x, pos.y, pos.z);
      face(object, a, b);
      return true;
    }

    const s = patrol.current;
    const segLen = s.from.distanceTo(s.to) || 0.0001;
    s.t += (speed * delta) / segLen;
    if (s.t >= 1) {
      s.t = 0;
      s.segment = (s.segment + 1) % path.length;
      s.from = s.to;
      s.to = new THREE.Vector3(...path[(s.segment + 1) % path.length]);
    }
    const pos = new THREE.Vector3().lerpVectors(s.from, s.to, s.t);
    object.position.set(pos.x, pos.y, pos.z);
    face(object, s.from, s.to);
    return true;
  }

  return tick;
}
