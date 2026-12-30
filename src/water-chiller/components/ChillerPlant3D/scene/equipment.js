import * as THREE from "three";
import { COLORS, PLANT } from "./config";
import { surface } from "./batch";
import { S, box, cyl, dome, flange, handrail, rbox, ring, strut, sweepPipe } from "./primitives";

const PORT = {
  chws: surface(COLORS.CHWS, 0.45, 0.1),
  chwr: surface(COLORS.CHWR, 0.45, 0.1),
  refrigerant: surface(COLORS.REFRIG, 0.38, 0.35),
};

function group(parent, { id, position }) {
  const g = new THREE.Group();
  g.position.set(...position);
  g.userData.id = id;
  parent.add(g);
  return g;
}

/** Concrete housekeeping plinth from the floor up to local height `top`. */
function plinth(g, w, d, top, floor) {
  rbox(g, [w, top - floor, d], [0, (top + floor) / 2, 0], S.concrete, 0.1);
}

function chiller(parent, pipes, item) {
  const g = group(parent, item);
  const { id } = item;
  plinth(g, 20, 10.6, -3.6, -4.4);
  const condenserPaint = surface("#7d97a3", 0.4, 0.25);
  const sheet = surface("#566a75", 0.45, 0.35);

  [-7.3, -2.6, 2.6, 7.3].forEach((x, i) => {
    const outer = i === 0 || i === 3;
    rbox(g, [outer ? 0.45 : 0.25, outer ? 5.0 : 2.4, 8.8], [x, outer ? -0.7 : -2.2, 0], sheet, 0.08);
  });
  [-7.3, 7.3].forEach((x) => box(g, [1.6, 0.4, 9.2], [x, -3.4, 0], S.frame));

  // Evaporator is wrapped in closed-cell insulation; condenser is bare painted steel.
  cyl(g, 2.12, 14.4, [0, -0.6, 2.1], S.insulation, "x", 36);
  cyl(g, 1.95, 14.4, [0, -0.6, -2.1], condenserPaint, "x", 36);
  [-4.9, 0, 4.9].forEach((x) => cyl(g, 2.16, 0.18, [x, -0.6, 2.1], S.rubber, "x", 36));
  [-4.9, 0, 4.9].forEach((x) => cyl(g, 2.02, 0.14, [x, -0.6, -2.1], sheet, "x", 36));

  // Water boxes with bolted end covers and nozzles.
  [-1, 1].forEach((side) => [2.1, -2.1].forEach((z) => {
    const paint = z > 0 ? S.insulation : condenserPaint;
    cyl(g, 1.98, 1.3, [side * 8.15, -0.6, z], paint, "x", 32);
    cyl(g, 2.15, 0.22, [side * 8.85, -0.6, z], sheet, "x", 32);
    dome(g, 1.7, 0.18, [side * 8.95, -0.6, z], paint, side > 0 ? "x" : "-x");
    for (let k = 0; k < 14; k += 1) {
      const a = (k / 14) * Math.PI * 2;
      cyl(g, 0.09, 0.2, [side * 9.03, -0.6 + Math.sin(a) * 1.95, z + Math.cos(a) * 1.95], S.steel, "x", 6);
    }
    cyl(g, 0.5, 1.4, [side * 8.3, -0.6, Math.sign(z) * 4.2], paint, "z", 20);
    flange(g, [side * 8.3, -0.6, Math.sign(z) * 4.8], 0.5, "z");
  }));

  // Centrifugal compressor and motor on top of the shells.
  const comp = new THREE.Group();
  comp.userData.id = `${id}-COMP`;
  g.add(comp);
  const cast = surface("#4d6572", 0.42, 0.4);
  [-2.6, 0.2].forEach((x) => rbox(comp, [0.5, 1.6, 3.4], [x, 1.9, 0], S.frame, 0.06));
  cyl(comp, 1.3, 4.4, [-1.5, 3.6, 0], S.motor, "x", 32);
  for (let x = -3.3; x < 0.4; x += 0.42) cyl(comp, 1.42, 0.08, [x, 3.6, 0], S.motor, "x", 28);
  dome(comp, 1.3, 0.35, [-3.7, 3.6, 0], S.motor, "-x");
  rbox(comp, [1.5, 1.0, 1.4], [-1.8, 5.1, 0], S.cabinet, 0.1);
  cyl(comp, [1.7, 1.45], 1.0, [1.2, 3.6, 0], cast, "x", 32);
  ring(comp, 1.5, 0.72, [2.1, 3.6, 0], cast, "x", 36);
  cyl(comp, 1.55, 1.0, [2.1, 3.6, 0], cast, "x", 32);
  flange(comp, [2.95, 3.6, 0], 0.78, "x");

  // Refrigerant circuit: evaporator -> compressor -> condenser -> expansion valve -> evaporator.
  const ref = new THREE.Group();
  ref.position.copy(g.position);
  ref.userData.id = `${id}-REF`;
  pipes.add(ref);
  const line = (points, r) => ref.add(new THREE.Mesh(sweepPipe(points, r), PORT.refrigerant));
  line([[5.4, 1.2, 2.1], [5.4, 3.6, 2.1], [5.4, 3.6, 0], [2.9, 3.6, 0]], 0.72);
  line([[2.1, 4.0, -1.2], [2.1, 4.6, -3.1], [2.1, 1.0, -3.1], [2.1, 0.3, -2.4]], 0.5);
  line([[-5.4, 1.1, -2.1], [-5.4, 2.7, -2.1], [-5.4, 2.7, 2.1], [-5.4, 1.2, 2.1]], 0.3);
  const exv = new THREE.Group();
  exv.userData.id = `${id}-EXV`;
  g.add(exv);
  cyl(exv, 0.55, 1.1, [-5.4, 2.7, 0], S.stainless, "z", 18);
  cyl(exv, 0.42, 1.0, [-5.4, 3.4, 0], S.darkSteel, "y", 18);

  // Operator panel on the aisle side.
  strut(g, [-1.4, -3.4, 4.9], [-1.4, 0.4, 4.9], 0.3, S.frame);
  strut(g, [1.0, -3.4, 4.9], [1.0, 0.4, 4.9], 0.3, S.frame);
  rbox(g, [3.6, 3.2, 1.0], [-0.2, 1.6, 4.9], S.cabinet, 0.12);
  box(g, [1.7, 1.1, 0.06], [-0.6, 2.2, 5.42], S.screen);
  cyl(g, 0.16, 0.14, [1.0, 2.5, 5.44], S.lamp, "z", 14);
  cyl(g, 0.16, 0.16, [1.0, 1.4, 5.44], S.red, "z", 14);
  cyl(g, 0.28, 0.5, [-1.8, 5.8, 0], S.lamp, "y", 14);
}

function pump(parent, item, axis = "x") {
  const g = group(parent, item);
  if (axis === "z") g.rotation.y = Math.PI / 2;
  plinth(g, 10, 4.6, -1.55, -2.1);
  rbox(g, [8.9, 0.35, 3.0], [-0.1, -1.38, 0], S.frame, 0.06);

  cyl(g, 1.12, 3.5, [-2.7, 0, 0], S.motor, "x", 28);
  for (let x = -4.2; x < -1.1; x += 0.34) cyl(g, 1.24, 0.07, [x, 0, 0], S.motor, "x", 24);
  cyl(g, 1.2, 0.5, [-4.55, 0, 0], S.darkSteel, "x", 28);
  dome(g, 1.15, 0.2, [-4.8, 0, 0], S.darkSteel, "-x");
  rbox(g, [1.2, 0.7, 1.1], [-2.6, 1.42, 0], S.cabinet, 0.08);
  [-3.7, -1.6].forEach((x) => box(g, [0.5, 0.7, 2.3], [x, -0.95, 0], S.frame));

  // Coupling guard, bearing frame, volute, suction and discharge nozzles.
  cyl(g, 0.62, 1.1, [-0.4, 0, 0], S.yellow, "x", 20);
  cyl(g, [0.62, 0.95], 0.8, [0.5, 0, 0], S.pumpBlue, "x", 24);
  cyl(g, 1.5, 1.0, [1.8, 0, 0], S.pumpBlue, "x", 32);
  ring(g, 1.35, 0.5, [1.8, 0, 0], S.pumpBlue, "x", 32);
  cyl(g, [0.6, 1.0], 1.0, [2.8, 0, 0], S.pumpBlue, "x", 24);
  cyl(g, 0.56, 2.6, [4.5, 0, 0], S.pumpBlue, "x", 22);
  flange(g, [3.5, 0, 0], 0.56, "x");
  flange(g, [5.65, 0, 0], 0.56, "x");
  cyl(g, 0.56, 1.4, [1.8, 1.8, 0], S.pumpBlue, "y", 22);
  flange(g, [1.8, 2.45, 0], 0.56, "y");
  box(g, [0.9, 0.9, 1.8], [1.8, -1.2, 0], S.pumpBlue);
  box(g, [0.4, 0.95, 0.8], [4.6, -0.95, 0], S.frame);
  cyl(g, 0.17, 0.3, [-2.6, 1.9, 0], S.lamp, "y", 14);
}

function coolingTower(parent, item, basinId) {
  const g = group(parent, item);
  const { id } = item;
  const casing = surface("#b9c4c3", 0.5, 0.2);
  const casingDark = surface("#8b9896", 0.5, 0.25);

  [-8.8, 0, 8.8].forEach((x) => [-6, 6].forEach((z) => {
    rbox(g, [1.6, 0.5, 1.6], [x, -7.8, z], S.concrete, 0.06);
    box(g, [0.55, 4.6, 0.55], [x, -5.3, z], S.galvanised);
  }));
  [-6, 6].forEach((z) => {
    strut(g, [-8.8, -7.3, z], [0, -3.2, z], 0.25, S.galvanised);
    strut(g, [8.8, -7.3, z], [0, -3.2, z], 0.25, S.galvanised);
    box(g, [20.4, 0.5, 0.5], [0, -3.2, z], S.galvanised);
  });

  rbox(g, [20.4, 2.9, 14.4], [0, -1.5, 0], casingDark, 0.15, basinId);
  rbox(g, [20.8, 0.3, 14.8], [0, -0.05, 0], casing, 0.08);

  // Drift-lit fill pack recessed behind the louvres.
  const fill = new THREE.Group();
  fill.userData.id = `${id}-FILL`;
  g.add(fill);
  box(fill, [18.2, 5.2, 11.4], [0, 2.6, 0], surface("#26363a", 0.9));
  for (let x = -8.6; x <= 8.6; x += 0.86) {
    [-5.75, 5.75].forEach((z) => box(fill, [0.1, 5.1, 0.12], [x, 2.6, z], surface("#4d6a6d", 0.75)));
  }
  [-9.4, 9.4].forEach((x) => {
    rbox(g, [0.35, 9.2, 13.2], [x, 4.6, 0], casing, 0.08);
    for (let z = -5.5; z <= 5.5; z += 1.1) box(g, [0.14, 8.8, 0.18], [x * 1.022, 4.6, z], casingDark);
  });
  [-6.5, 6.5].forEach((z) => {
    rbox(g, [19, 3.8, 0.35], [0, 7.3, z], casing, 0.08);
    for (let x = -8.4; x <= 8.4; x += 1.4) box(g, [0.18, 3.5, 0.14], [x, 7.3, z * 1.03], casingDark);
    [-9.2, -3.1, 3.1, 9.2].forEach((x) => box(g, [0.35, 5.4, 0.4], [x, 2.7, z], casingDark));
    for (let y = 0.6; y < 5.3; y += 0.72) {
      const slat = box(g, [18.6, 0.07, 0.95], [0, y, z], casing);
      slat.rotation.x = z > 0 ? 0.7 : -0.7;
    }
  });
  box(g, [19.2, 0.35, 13.4], [0, 9.35, 0], casingDark);

  // Flared fan stack (both faces so the throat reads as hollow).
  const outer = [[4.95, 9.5], [4.55, 10.0], [4.4, 10.8], [4.6, 11.8]];
  const profile = [...outer, ...outer.slice().reverse().map(([r, y]) => [r - 0.14, y])];
  const stack = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 40);
  g.add(new THREE.Mesh(stack, casing));
  cyl(g, 4.35, 0.05, [0, 9.56, 0], S.void, "y", 36);
  [0, Math.PI / 2].forEach((a) => {
    const bar = box(g, [9.0, 0.14, 0.14], [0, 11.7, 0], S.galvanised);
    bar.rotation.y = a;
  });
  [1.5, 2.6, 3.7].forEach((r) => ring(g, r, 0.045, [0, 11.7, 0], S.galvanised, "y", 36));
  cyl(g, 0.7, 1.0, [0, 9.95, 0], S.motor, "y", 20);

  handrail(g, [[-9.3, 9.5, -6.4], [9.3, 9.5, -6.4], [9.3, 9.5, 6.4], [-9.3, 9.5, 6.4], [-9.3, 9.5, -6.4]], 2.6);
  [-0.5, 0.5].forEach((z) => box(g, [0.12, 20, 0.12], [10.3, 2, z + 4], S.yellow));
  for (let y = -7.4; y < 11.5; y += 0.9) box(g, [0.1, 0.1, 1.0], [10.3, y, 4], S.yellow);

  const spray = new THREE.Group();
  spray.userData.id = `${id}-SPRAY`;
  g.add(spray);
  cyl(spray, 0.62, 1.0, [4, 5.5, 6.9], S.galvanised, "z", 20);
  flange(spray, [4, 5.5, 7.3], 0.58, "z");
  cyl(g, 0.62, 0.8, [-4, -2.2, 7.4], S.galvanised, "z", 20, basinId);
  flange(g, [-4, -2.2, 7.7], 0.58, "z", S.steel, basinId);
  cyl(g, 0.24, 0.36, [8.6, 9.0, 6.8], S.lamp, "z", 14);
}

/** Exported so the animated rotor shares the tower's proportions. */
export function fanRotorGeometry() {
  const blades = new THREE.Group();
  for (let i = 0; i < 7; i += 1) {
    const arm = new THREE.Group();
    arm.rotation.y = (i / 7) * Math.PI * 2;
    const blade = box(arm, [3.3, 0.07, 1.15], [2.35, 0, 0], S.stainless);
    blade.rotation.x = 0.42;
    blades.add(arm);
  }
  cyl(blades, 0.75, 0.4, [0, 0, 0], S.darkSteel, "y", 20);
  return blades;
}

function ahu(parent, item) {
  const g = group(parent, item);
  plinth(g, 11.4, 6.6, -3.7, -4.2);
  [-4.4, 0, 4.4].forEach((x) => [-2.3, 2.3].forEach((z) => box(g, [0.35, 1.3, 0.35], [x, -3.05, z], S.galvanised)));
  [-2.3, 2.3].forEach((z) => box(g, [10, 0.4, 0.35], [0, -2.25, z], S.galvanised));

  rbox(g, [10, 4.5, 5.2], [0, 0.2, 0], S.panel, 0.14);
  [-5.0, -1.75, 1.6, 5.0].forEach((x) => box(g, [0.16, 4.56, 5.26], [x, 0.2, 0], S.galvanised));
  [-3.38, -0.08, 3.3].forEach((x, i) => {
    rbox(g, [2.75, 3.7, 0.14], [x, 0.2, 2.64], S.panel, 0.05);
    [-1.3, 1.3].forEach((dy) => box(g, [0.14, 0.42, 0.14], [x - 1.2, 0.2 + dy, 2.76], S.darkSteel));
    box(g, [0.12, 0.8, 0.2], [x + 1.1, 0.1, 2.78], S.rubber);
    if (i > 0) {
      cyl(g, 0.48, 0.1, [x, 0.9, 2.74], S.darkSteel, "z", 22);
      cyl(g, 0.38, 0.12, [x, 0.9, 2.75], surface("#1a2b36", 0.08, 0.3), "z", 22);
    }
  });
  // Return-air intake louvre and flexible supply-duct collar.
  box(g, [0.1, 3.4, 4.2], [-5.1, 0.2, 0], S.void);
  for (let y = -1.3; y < 1.9; y += 0.38) box(g, [0.35, 0.05, 4.2], [-5.2, y, 0], S.galvanised).rotation.z = 0.6;
  box(g, [0.5, 2.7, 3.7], [5.25, 0.5, 0], S.rubber);
  box(g, [1.2, 2.9, 3.9], [6.05, 0.5, 0], S.galvanised);
  box(g, [0.05, 2.6, 3.6], [6.66, 0.5, 0], S.void);
  for (let y = -0.6; y < 1.8; y += 0.45) box(g, [0.3, 0.05, 3.6], [6.6, y, 0], S.stainless).rotation.z = -0.35;

  rbox(g, [1.5, 1.9, 0.6], [4.0, 3.45, 1.9], S.cabinet, 0.06);
  box(g, [0.7, 0.45, 0.05], [4.0, 3.75, 2.22], S.screen);
  cyl(g, 0.12, 0.1, [4.4, 3.1, 2.24], S.lamp, "z", 12);

  cyl(g, 0.38, 0.9, [-3.6, -0.9, -2.9], PORT.chws, "z", 18);
  cyl(g, 0.38, 0.9, [-2.2, 0.9, -2.9], PORT.chwr, "z", 18);
  flange(g, [-3.6, -0.9, -2.7], 0.38, "z");
  flange(g, [-2.2, 0.9, -2.7], 0.38, "z");
}

function fcu(parent, item) {
  const g = group(parent, item);
  plinth(g, 7.4, 4.2, -3.0, -3.4);
  [-2.7, 2.7].forEach((x) => [-1.2, 1.2].forEach((z) => box(g, [0.28, 1.9, 0.28], [x, -2.1, z], S.galvanised)));
  rbox(g, [6.4, 2.3, 3.1], [0, -0.05, 0], S.panel, 0.12);
  rbox(g, [1.9, 1.7, 0.1], [-1.9, -0.05, 1.56], S.panelGrey, 0.04);
  box(g, [3.3, 1.5, 0.06], [1.2, -0.05, 1.56], S.void);
  for (let y = -0.7; y < 0.7; y += 0.2) box(g, [3.3, 0.04, 0.22], [1.2, y, 1.62], S.stainless).rotation.x = 0.5;
  [[1.2, 0.76, 3.5, 0.1], [1.2, -0.86, 3.5, 0.1]].forEach(([x, y, w, h]) => box(g, [w, h, 0.16], [x, y, 1.62], S.galvanised));
  rbox(g, [0.9, 0.7, 0.4], [-2.4, 1.4, 0.9], S.cabinet, 0.05);
  cyl(g, 0.09, 0.08, [-2.2, 1.45, 1.13], S.lamp, "z", 12);
  cyl(g, 0.26, 0.7, [-2.4, -0.3, -1.7], PORT.chws, "z", 14);
  cyl(g, 0.26, 0.7, [-1.2, 0.5, -1.7], PORT.chwr, "z", 14);
}

function storageTank(parent, item) {
  const g = group(parent, item);
  const { id } = item;
  const jacket = surface("#c4cacd", 0.36, 0.8);
  plinth(g, 14, 14, -8.0, -8.8);
  cyl(g, 5.5, 0.5, [0, -7.75, 0], S.darkSteel, "y", 48);
  cyl(g, 5.2, 14.6, [0, -0.3, 0], jacket, "y", 56);
  for (let y = -5.6; y < 7; y += 2.1) cyl(g, 5.235, 0.12, [0, y, 0], S.steel, "y", 56);
  for (let k = 0; k < 14; k += 1) {
    const a = (k / 14) * Math.PI * 2 + 0.2;
    box(g, [0.1, 14.4, 0.1], [Math.cos(a) * 5.2, -0.3, Math.sin(a) * 5.2], S.steel).rotation.y = -a;
  }
  dome(g, 5.3, 0.22, [0, 7.0, 0], jacket, "y", 48);
  cyl(g, 0.9, 0.4, [0, 8.2, 0], S.steel, "y", 24);
  cyl(g, 0.24, 1.3, [2.2, 8.2, 0.8], S.galvanised, "y", 14);

  // Caged ladder facing the plant aisle.
  [-0.5, 0.5].forEach((dx) => box(g, [0.12, 15.6, 0.12], [dx, 0.2, 5.75], S.yellow));
  for (let y = -7; y < 7.8; y += 0.8) box(g, [1.0, 0.09, 0.09], [0, y, 5.75], S.yellow);
  for (let y = -2; y < 8.4; y += 2) ring(g, 0.95, 0.05, [0, y, 6.4], S.yellow, "y", 20);

  // Level gauge: liquid column inside a sight tube.
  cyl(g, 0.1, 9.6, [-3.9, -0.6, 3.75], S.dial, "y", 10);
  cyl(g, 0.14, 6.6, [-3.9, -2.1, 3.75], surface("#1b86d8", 0.15, 0, 0.12), "y", 10);
  cyl(g, 0.16, 0.12, [1.6, -4.6, 5.1], S.lamp, "z", 12);

  cyl(g, 0.44, 1.2, [-2, -5.8, -4.9], PORT.chws, "z", 20, `${id}-SUP`);
  cyl(g, 0.44, 1.2, [2, 5.2, -4.9], PORT.chwr, "z", 20, `${id}-RET`);
  flange(g, [-2, -5.8, -5.4], 0.4, "z");
  flange(g, [2, 5.2, -5.4], 0.4, "z");
}

function expansionTank(parent, item) {
  const g = group(parent, item);
  plinth(g, 6.4, 6.4, -5.6, -6.2);
  [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]].forEach(([x, z]) => box(g, [0.35, 2.2, 0.35], [x, -4.6, z], S.frame));
  const paint = surface("#b9322a", 0.36, 0.15);
  cyl(g, 2.35, 8.6, [0, 0.4, 0], paint, "y", 36);
  dome(g, 2.35, 0.45, [0, 4.7, 0], paint, "y");
  dome(g, 2.35, 0.45, [0, -3.9, 0], paint, "-y");
  [-1.7, 2.4].forEach((y) => cyl(g, 2.4, 0.12, [0, y, 0], S.darkSteel, "y", 36));
  cyl(g, 0.22, 1.0, [0, 6.1, 0], S.steel, "y", 14);
  rbox(g, [1.5, 1.0, 0.08], [0, 0.6, 2.36], S.panel, 0.03);
  cyl(g, 0.3, 1.5, [-2.95, -2.4, 0], PORT.chwr, "x", 16);
  flange(g, [-3.6, -2.4, 0], 0.26, "x");
}

function airSeparator(parent, item) {
  const g = group(parent, item);
  plinth(g, 3.2, 3.2, -3.0, -3.6);
  cyl(g, 1.05, 4.4, [0, 0.1, 0], S.stainless, "y", 28);
  dome(g, 1.05, 0.5, [0, 2.3, 0], S.stainless, "y");
  dome(g, 1.05, 0.5, [0, -2.1, 0], S.stainless, "-y");
  [-0.6, 0.6].forEach((x) => box(g, [0.2, 1.2, 0.9], [x, -2.6, 0], S.frame));
  [-1.0, 1.2].forEach((y) => cyl(g, 1.09, 0.1, [0, y, 0], S.steel, "y", 28));
  flange(g, [0, 3.0, 0], 0.32, "y");
}

function chemicalPot(parent, item) {
  const g = group(parent, item);
  plinth(g, 6.6, 5.0, -2.8, -3.3);
  [-1.0, 1.0].forEach((x) => [-0.9, 0.9].forEach((z) => box(g, [0.2, 1.4, 0.2], [x, -2.2, z], S.frame)));
  cyl(g, 1.45, 4.0, [0, 0.3, 0], S.stainless, "y", 30);
  dome(g, 1.45, 0.4, [0, 2.3, 0], S.stainless, "y");
  dome(g, 1.45, 0.4, [0, -1.7, 0], S.stainless, "-y");
  cyl(g, 0.5, 0.35, [0, 3.0, 0], S.steel, "y", 20);
  ring(g, 0.42, 0.06, [0, 3.35, 0], S.red, "y", 18);
  rbox(g, [1.2, 1.2, 0.06], [0, 0.6, 1.46], S.yellow, 0.02);
  [-1, 1].forEach((side) => {
    cyl(g, 0.24, 1.0, [side * 1.9, -0.6, 0], PORT.chwr, "x", 14);
    flange(g, [side * 2.35, -0.6, 0], 0.2, "x");
  });
}

export function buildEquipment(parent, pipes) {
  PLANT.chillers.forEach((item) => chiller(parent, pipes, item));
  PLANT.primaryPumps.forEach((item) => pump(parent, item));
  PLANT.condenserPumps.forEach((item) => pump(parent, item));
  PLANT.secondaryPumps.forEach((item) => pump(parent, item, "z"));
  PLANT.towers.forEach((item, i) => coolingTower(parent, item, `BASIN0${i + 1}`));
  PLANT.ahus.forEach((item) => ahu(parent, item));
  PLANT.fcus.forEach((item) => fcu(parent, item));
  PLANT.storageTanks.forEach((item) => storageTank(parent, item));
  expansionTank(parent, PLANT.expansionTank);
  airSeparator(parent, PLANT.airSeparator);
  chemicalPot(parent, PLANT.chemicalPot);
}
