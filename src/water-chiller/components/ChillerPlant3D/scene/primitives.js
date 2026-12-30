import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { surface } from "./batch";

const UP = new THREE.Vector3(0, 1, 0);
const AXES = {
  x: new THREE.Vector3(1, 0, 0),
  y: UP,
  z: new THREE.Vector3(0, 0, 1),
};

export const S = {
  concrete: surface("#a9a7a1", 0.9),
  steel: surface("#8d959c", 0.36, 0.9),
  darkSteel: surface("#4a5157", 0.45, 0.8),
  galvanised: surface("#b4bbc0", 0.42, 0.85),
  stainless: surface("#c9ced2", 0.24, 0.95),
  castIron: surface("#33424f", 0.55, 0.35),
  frame: surface("#3b444d", 0.55, 0.35),
  rubber: surface("#1b1d20", 0.88),
  insulation: surface("#23272b", 0.8),
  panel: surface("#dfe3e4", 0.42, 0.1),
  panelGrey: surface("#aeb7bc", 0.45, 0.15),
  cabinet: surface("#c9cdca", 0.48, 0.15),
  yellow: surface("#e0a80c", 0.5, 0.05),
  red: surface("#b51f1a", 0.42, 0.1),
  pumpBlue: surface("#1d5480", 0.38, 0.2),
  motor: surface("#5f7f86", 0.42, 0.3),
  dial: surface("#f4f4ef", 0.3),
  screen: surface("#1f9fd6", 0.2, 0, 0.35),
  lamp: surface("#777777", 0.3, 0, 1),
  void: surface("#0d1113", 0.95),
};

function add(parent, geometry, mat, position, id) {
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.position.set(...position);
  if (id) mesh.userData.id = id;
  parent.add(mesh);
  return mesh;
}

export const box = (g, size, position, mat, id) => add(g, new THREE.BoxGeometry(...size), mat, position, id);

/** Bevelled box: the edge highlights are what stop housings looking like CG blocks. */
export const rbox = (g, size, position, mat, radius = 0.12, id = null) =>
  add(g, new RoundedBoxGeometry(...size, 2, radius), mat, position, id);

export function cyl(g, radius, length, position, mat, axis = "y", segments = 24, id = null) {
  const [r0, r1] = Array.isArray(radius) ? radius : [radius, radius];
  const mesh = add(g, new THREE.CylinderGeometry(r0, r1, length, segments), mat, position, id);
  if (axis !== "y") mesh.quaternion.setFromUnitVectors(UP, typeof axis === "string" ? AXES[axis] : axis);
  return mesh;
}

export function ring(g, radius, tube, position, mat, axis = "y", segments = 32, id = null) {
  const mesh = add(g, new THREE.TorusGeometry(radius, tube, 6, segments), mat, position, id);
  mesh.quaternion.setFromUnitVectors(AXES.z, AXES[axis]);
  return mesh;
}

export function dome(g, radius, squash, position, mat, axis = "y", segments = 28) {
  const geometry = new THREE.SphereGeometry(radius, segments, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  geometry.scale(1, squash, 1);
  geometry.computeVertexNormals();
  const mesh = add(g, geometry, mat, position);
  const dir = { "-x": [-1, 0, 0], "-y": [0, -1, 0], "-z": [0, 0, -1] }[axis];
  mesh.quaternion.setFromUnitVectors(UP, dir ? new THREE.Vector3(...dir) : AXES[axis]);
  return mesh;
}

export function strut(g, from, to, thickness, mat) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const d = b.clone().sub(a);
  const mesh = add(g, new THREE.BoxGeometry(thickness, d.length(), thickness), mat, a.add(b).multiplyScalar(0.5).toArray());
  mesh.quaternion.setFromUnitVectors(UP, d.normalize());
  return mesh;
}

/** Bolted flange pair with visible bolt heads. */
export function flange(g, position, radius, axis, mat = S.steel, id = null) {
  cyl(g, radius * 1.45, radius * 0.4, position, mat, axis, 24, id);
}

export function handrail(g, points, height = 3.4) {
  for (let i = 0; i < points.length - 1; i += 1) {
    const [a, b] = [points[i], points[i + 1]];
    const length = Math.hypot(b[0] - a[0], b[2] - a[2]);
    const posts = Math.max(1, Math.round(length / 5));
    for (let k = 0; k <= posts; k += 1) {
      const t = k / posts;
      box(g, [0.16, height, 0.16], [a[0] + (b[0] - a[0]) * t, a[1] + height / 2, a[2] + (b[2] - a[2]) * t], S.yellow);
    }
    [height, height * 0.55].forEach((h) => strut(g, [a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], 0.16, S.yellow));
  }
}

/**
 * Sweeps a round pipe along a polyline with true-radius elbows.
 * aFlow = (distance along pipe, angle 0..1, radius) drives the flow shader.
 */
export function sweepPipe(points, radius, bend = radius * 2.1 + 0.15) {
  const pts = points.map((p) => new THREE.Vector3(...p));
  const samples = [{ p: pts[0].clone(), t: pts[1].clone().sub(pts[0]).normalize() }];
  for (let i = 1; i < pts.length - 1; i += 1) {
    const inDir = pts[i].clone().sub(pts[i - 1]);
    const outDir = pts[i + 1].clone().sub(pts[i]);
    const room = 0.48 * Math.min(inDir.length(), outDir.length());
    inDir.normalize();
    outDir.normalize();
    const angle = inDir.angleTo(outDir);
    if (angle < 0.01) continue;
    const offset = Math.min(bend * Math.tan(angle / 2), room);
    const r = offset / Math.tan(angle / 2);
    const start = pts[i].clone().addScaledVector(inDir, -offset);
    const inward = outDir.clone().addScaledVector(inDir, -outDir.dot(inDir)).normalize();
    const centre = start.clone().addScaledVector(inward, r);
    for (let k = 0; k <= 7; k += 1) {
      const a = (angle * k) / 7;
      samples.push({
        p: centre.clone().addScaledVector(inward, -r * Math.cos(a)).addScaledVector(inDir, r * Math.sin(a)),
        t: inDir.clone().multiplyScalar(Math.cos(a)).addScaledVector(inward, Math.sin(a)),
      });
    }
  }
  const last = pts[pts.length - 1];
  samples.push({ p: last.clone(), t: last.clone().sub(pts[pts.length - 2]).normalize() });

  const seg = radius > 0.3 ? 18 : 10;
  const position = [];
  const normal = [];
  const flow = [];
  const index = [];
  const n = new THREE.Vector3(0, 1, 0);
  if (Math.abs(samples[0].t.y) > 0.9) n.set(1, 0, 0);
  const b = new THREE.Vector3();
  const v = new THREE.Vector3();
  let distance = 0;
  samples.forEach(({ p, t }, i) => {
    if (i) distance += p.distanceTo(samples[i - 1].p);
    n.addScaledVector(t, -n.dot(t)).normalize();
    b.crossVectors(t, n);
    for (let k = 0; k <= seg; k += 1) {
      const a = (k / seg) * Math.PI * 2;
      v.copy(n).multiplyScalar(Math.cos(a)).addScaledVector(b, Math.sin(a));
      normal.push(v.x, v.y, v.z);
      position.push(p.x + v.x * radius, p.y + v.y * radius, p.z + v.z * radius);
      flow.push(distance, k / seg, radius);
    }
    if (i) {
      const row = (i - 1) * (seg + 1);
      for (let k = 0; k < seg; k += 1) {
        const q = row + k;
        index.push(q, q + 1, q + seg + 1, q + 1, q + seg + 2, q + seg + 1);
      }
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  geometry.setAttribute("aFlow", new THREE.Float32BufferAttribute(flow, 3));
  geometry.setIndex(index);
  return geometry;
}
