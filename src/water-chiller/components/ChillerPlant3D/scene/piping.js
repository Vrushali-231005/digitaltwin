import * as THREE from "three";
import { COLORS, PLANT } from "./config";
import { surface } from "./batch";
import { S, box, cyl, flange, ring, sweepPipe } from "./primitives";

const PAINT = Object.fromEntries(Object.entries(COLORS).map(([k, hex]) => [k, surface(hex, 0.42, 0.12)]));
const DIR = { x: 0, y: 1, z: 2 };

/*
 * Every run is listed in the direction the water moves, so the flow shader only
 * needs distance-along-pipe. `needs` names the machines that must be running for
 * that run to flow; headers instead flow while any of `anyOf` is running.
 */
export function buildPiping(pipes, fittings) {
  const rules = new Map();

  function pipe(id, points, r, loop, rule = {}) {
    const mesh = new THREE.Mesh(sweepPipe(points, r), PAINT[loop]);
    mesh.userData.id = id;
    pipes.add(mesh);
    rules.set(id, rule);

    // Jacket seams on straight lengths, plus a flanged joint at each open end.
    for (let i = 0; i < points.length - 1; i += 1) {
      const a = new THREE.Vector3(...points[i]);
      const b = new THREE.Vector3(...points[i + 1]);
      const dir = b.clone().sub(a);
      const length = dir.length();
      dir.normalize();
      const count = Math.floor((length - r * 6) / 7);
      for (let k = 0; k < count; k += 1) {
        const at = a.clone().addScaledVector(dir, (length * (k + 1)) / (count + 1));
        cyl(pipes, r * 1.035, r < 0.3 ? 0.12 : 0.2, at.toArray(), S.galvanised, dir, r > 0.3 ? 18 : 10, id);
      }
    }
  }

  function header(id, x0, x1, y, z, r, loop, rule) {
    pipe(id, [[x0, y, z], [x1, y, z]], r, loop, rule);
  }
  function cap(id, x, y, z, r) {
    cyl(pipes, r * 1.4, r * 0.3, [x, y, z], S.steel, "x", 26, id);
  }

  function valve(id, position, axis, r, kind = "gate") {
    const g = new THREE.Group();
    g.position.set(...position);
    g.userData.id = id;
    fittings.add(g);
    const off = (d) => [0, 0, 0].map((_, i) => (i === DIR[axis] ? d : 0));
    const stemAxis = axis === "y" ? "z" : "y";
    const up = (d) => [0, 0, 0].map((_, i) => (i === DIR[stemAxis] ? d : 0));
    const w = r * 1.5;
    cyl(g, r * 1.25, w * 1.5, off(0), S.castIron, axis, 22);
    flange(g, off(-w), r, axis);
    flange(g, off(w), r, axis);
    cyl(g, r * 0.75, r * 1.4, up(r * 1.5), S.castIron, stemAxis, 16);
    if (kind === "motor") {
      const size = [r * 2.6, r * 2.6, r * 2.6];
      size[DIR[stemAxis]] = r * 2;
      box(g, size, up(r * 3.1), S.yellow);
      cyl(g, r * 0.6, r * 0.4, up(r * 4.2), S.rubber, stemAxis, 16);
    } else if (kind === "check") {
      cyl(g, r * 1.0, r * 0.3, up(r * 2.2), S.steel, stemAxis, 18);
    } else {
      cyl(g, r * 0.16, r * 2, up(r * 2.8), S.stainless, stemAxis, 8);
      ring(g, r * 1.25, r * 0.13, up(r * 3.5), S.red, stemAxis, 24);
      [0, 1, 2].forEach((k) => {
        const spoke = box(g, [r * 2.4, r * 0.12, r * 0.12], up(r * 3.5), S.red);
        if (stemAxis === "y") spoke.rotation.y = (k * Math.PI) / 3;
        else spoke.rotation.z = (k * Math.PI) / 3;
      });
    }
  }

  /** Dial gauge standing on a pipe; `position` is the top of the pipe. */
  function gauge(id, [x, y, z]) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.userData.id = id;
    fittings.add(g);
    cyl(g, 0.08, 1.0, [0, 0.45, 0], S.steel, "y", 8);
    cyl(g, 0.5, 0.24, [0, 1.3, 0], S.stainless, "z", 26);
    cyl(g, 0.42, 0.04, [0, 1.3, 0.13], S.dial, "z", 26);
    const needle = box(g, [0.05, 0.34, 0.03], [0.09, 1.4, 0.16], S.red);
    needle.rotation.z = -0.6;
  }

  function strainer(id, [x, y, z], r) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.userData.id = id;
    fittings.add(g);
    cyl(g, r * 1.3, r * 3.2, [0, 0, 0], S.castIron, "z", 20);
    flange(g, [0, 0, -r * 1.7], r, "z");
    flange(g, [0, 0, r * 1.7], r, "z");
    cyl(g, r * 0.95, r * 2.6, [0, -r * 0.9, -r * 0.9], S.castIron, new THREE.Vector3(0, 1, 1).normalize(), 18);
  }

  const primary = { anyOf: PLANT.primaryPumps.map((p) => p.id) };
  const secondary = { anyOf: PLANT.secondaryPumps.map((p) => p.id) };
  const condenser = { anyOf: PLANT.condenserPumps.map((p) => p.id) };

  /* ---------- Primary chilled-water loop ---------- */
  header("CHWR-H", 44, -36, 9, 36, 1.1, "CHWR", primary);
  header("CHWS-H", -36, 40, 9, 40, 1.1, "CHWS", primary);
  [[-36, 36], [44, 36]].forEach(([x, z]) => cap("CHWR-H", x, 9, z, 1.1));
  [[-36, 40], [40, 40]].forEach(([x, z]) => cap("CHWS-H", x, 9, z, 1.1));
  pipe("DECOUPLER", [[-12, 9, 40], [-12, 5.4, 40], [-12, 5.4, 36], [-12, 9, 36]], 0.55, "REFRIG", primary);

  PLANT.chillers.forEach(({ id, position: [x] }, i) => {
    const pump = PLANT.primaryPumps[i].id;
    const needs = { needs: [id, pump] };
    const inlet = x - 8.3;
    const outlet = x + 8.3;
    const suction = x - 1.9;
    pipe(`${pump}-SUCT`, [[suction, 9, 36], [suction, 2.1, 36], [suction, 2.1, 23], [inlet + 3.85, 2.1, 23]], 0.56, "CHWR", needs);
    pipe(`${pump}-DISC`, [[inlet, 4.6, 23], [inlet, 7.5, 23], [inlet, 7.5, 14]], 0.56, "CHWR", needs);
    pipe(`${id}-CHWR`, [[inlet, 7.5, 14], [inlet, 7.5, 8.5], [inlet, 3.8, 8.5], [inlet, 3.8, 4.9]], 0.5, "CHWR", needs);
    pipe(`${id}-CHWS`, [[outlet, 3.8, 4.9], [outlet, 3.8, 8.5], [outlet, 12.4, 8.5], [outlet, 12.4, 40], [outlet, 9, 40]], 0.5, "CHWS", needs);
    valve(`${pump}-GV-1`, [suction, 2.1, 26.6], "z", 0.56);
    strainer(`${pump}-YS`, [suction, 2.1, 29.6], 0.56);
    valve(`${pump}-GV-3`, [suction, 2.1, 32.8], "z", 0.56);
    valve(`${pump}-GV-2`, [inlet, 7.5, 18.6], "z", 0.56);
    valve(`${id}-CHWR-V1`, [inlet, 7.5, 12.2], "z", 0.5);
    valve(`${id}-CHWS-V1`, [outlet, 7.6, 8.5], "y", 0.5);
    gauge(`${id}-TG-1`, [inlet, 8.0, 15.4]);
  });

  /* ---------- Secondary distribution to the building ---------- */
  pipe("BLDG-CHWS", [[0, 9, 62], [-50, 9, 62]], 0.82, "CHWS", secondary);
  pipe("BLDG-CHWS", [[0, 9, 62], [48, 9, 62]], 0.82, "CHWS", secondary);
  pipe("BLDG-CHWR", [[-50, 9, 66], [0, 9, 66]], 0.82, "CHWR", secondary);
  pipe("BLDG-CHWR", [[52, 9, 66], [0, 9, 66]], 0.82, "CHWR", secondary);
  cap("BLDG-CHWS", -50, 9, 62, 0.82);
  cap("BLDG-CHWS", 48, 9, 62, 0.82);
  cap("BLDG-CHWR", -50, 9, 66, 0.82);
  cap("BLDG-CHWR", 52, 9, 66, 0.82);

  PLANT.secondaryPumps.forEach(({ id, position: [x] }) => {
    const needs = { needs: [id] };
    pipe(`${id}-CHWS`, [[x, 9, 40], [x, 2.1, 40], [x, 2.1, 46.3]], 0.52, "CHWS", needs);
    pipe(`${id}-CHWS`, [[x, 4.6, 50.2], [x, 12.4, 50.2], [x, 12.4, 62], [x, 9, 62]], 0.52, "CHWS", needs);
    pipe(`${id}-CHWR`, [[x + 3, 9, 66], [x + 3, 14.6, 66], [x + 3, 14.6, 36], [x + 3, 9, 36]], 0.48, "CHWR", needs);
    valve(`${id}-BV-1`, [x, 2.1, 43.2], "z", 0.52);
  });

  PLANT.ahus.forEach(({ id, position: [x] }) => {
    const [s, r] = [x - 3.6, x - 2.2];
    pipe(`${id}-SUP`, [[s, 9, 62], [s, 12.4, 62], [s, 12.4, 82], [s, 3.3, 82], [s, 3.3, 85.2]], 0.38, "CHWS", { ...secondary, also: id });
    pipe(`${id}-RET`, [[r, 5.1, 85.2], [r, 5.1, 80.4], [r, 12.4, 80.4], [r, 12.4, 66], [r, 9, 66]], 0.38, "CHWR", { ...secondary, also: id });
    valve(`${id}-MCV-1`, [s, 7.4, 82], "y", 0.38, "motor");
  });

  PLANT.fcus.forEach(({ id, position: [x] }) => {
    const [s, r] = [x - 2.4, x - 1.2];
    pipe(`${id}-SUP`, [[s, 9, 62], [s, 12.4, 62], [s, 12.4, 104], [s, 3.1, 104], [s, 3.1, 106.2]], 0.26, "CHWS", { ...secondary, also: id });
    pipe(`${id}-RET`, [[r, 3.9, 106.2], [r, 3.9, 102.6], [r, 12.4, 102.6], [r, 12.4, 66], [r, 9, 66]], 0.26, "CHWR", { ...secondary, also: id });
  });

  /* ---------- Thermal storage ---------- */
  pipe("TANK-FEED-SUP", [[48, 9, 62], [48, 12.4, 62], [48, 12.4, 74]], 0.62, "CHWS", secondary);
  pipe("TANK-CHWS-H", [[48, 12.4, 74], [86, 12.4, 74]], 0.72, "CHWS", secondary);
  pipe("TANK-CHWR-H", [[86, 9, 70], [52, 9, 70]], 0.72, "CHWR", secondary);
  pipe("TANK-FEED-RET", [[52, 9, 70], [52, 9, 66]], 0.62, "CHWR", secondary);
  cap("TANK-CHWS-H", 48, 12.4, 74, 0.72);
  cap("TANK-CHWS-H", 86, 12.4, 74, 0.72);
  cap("TANK-CHWR-H", 52, 9, 70, 0.72);
  cap("TANK-CHWR-H", 86, 9, 70, 0.72);
  PLANT.storageTanks.forEach(({ id, position: [x] }) => {
    pipe(`${id}-SUP`, [[x - 2, 12.4, 74], [x - 2, 3, 74], [x - 2, 3, 78.6]], 0.4, "CHWS", { ...secondary, also: id });
    pipe(`${id}-RET`, [[x + 2, 14, 78.6], [x + 2, 14.4, 70], [x + 2, 9, 70]], 0.4, "CHWR", { ...secondary, also: id });
    valve(`${id}-BV-1`, [x - 2, 7, 74], "y", 0.4);
    valve(`${id}-GV-1`, [x + 2, 11.6, 70], "y", 0.4);
    gauge(`${id}-LG-1`, [x - 2, 3.4, 76.6]);
  });

  /* ---------- Expansion, air removal, chemical dosing ---------- */
  pipe("AS01", [[40, 9, 36], [40, 6.5, 36]], 0.32, "CHWR", {});
  pipe("ET01-CONN", [[43, 9, 36], [43, 3.8, 36], [43, 3.8, 28], [46.4, 3.8, 28]], 0.24, "CHWR", {});
  valve("ET01-V1", [43, 6, 36], "y", 0.3);
  gauge("ET01-PG-1", [43, 4.0, 31]);
  const dosing = { ...primary, also: "CP01" };
  pipe("CP01-CONN", [[37.6, 9, 36], [37.6, 1.4, 36], [37.6, 1.4, 18], [50.2, 1.4, 18], [50.2, 2.7, 18], [51.6, 2.7, 18]], 0.2, "CHWR", dosing);
  pipe("CP01-LOOP", [[56.4, 2.7, 18], [58, 2.7, 18], [58, 1.4, 18], [58, 1.4, 38], [41.8, 1.4, 38], [41.8, 1.4, 36], [41.8, 9, 36]], 0.2, "CHWR", dosing);
  valve("CP01-V1", [46, 1.4, 18], "x", 0.26);
  valve("CP01-V2", [58, 1.4, 25], "z", 0.26, "check");
  gauge("CP01-PG-1", [58, 1.6, 21]);

  /* ---------- Condenser-water loop ---------- */
  header("CDWS-H", 40, -40, 9, -34, 1.15, "CDWS", condenser);
  header("CDWR-H", -40, 40, 9, -39, 1.15, "CDWR", condenser);
  [-40, 40].forEach((x) => {
    cap("CDWS-H", x, 9, -34, 1.15);
    cap("CDWR-H", x, 9, -39, 1.15);
  });
  PLANT.chillers.forEach(({ id, position: [x] }, i) => {
    const pump = PLANT.condenserPumps[i].id;
    const needs = { needs: [id, pump] };
    const inlet = x - 8.3;
    const outlet = x + 8.3;
    const suction = x - 1.9;
    pipe(`${pump}-SUCT`, [[suction, 9, -34], [suction, 2.1, -34], [suction, 2.1, -26], [inlet + 3.85, 2.1, -26]], 0.56, "CDWS", needs);
    pipe(`${pump}-DISC`, [[inlet, 4.6, -26], [inlet, 7.5, -26], [inlet, 7.5, -16]], 0.56, "CDWS", needs);
    pipe(`${id}-CDWS`, [[inlet, 7.5, -16], [inlet, 7.5, -8.5], [inlet, 3.8, -8.5], [inlet, 3.8, -4.9]], 0.52, "CDWS", needs);
    pipe(`${id}-CDWR`, [[outlet, 3.8, -4.9], [outlet, 3.8, -8.5], [outlet, 12.4, -8.5], [outlet, 12.4, -39], [outlet, 9, -39]], 0.52, "CDWR", needs);
    valve(`${pump}-NRV-1`, [suction, 2.1, -30.2], "z", 0.56, "check");
    valve(`${id}-CDWS-V1`, [inlet, 7.5, -13.4], "z", 0.52);
    valve(`${id}-CDWR-V1`, [outlet, 7.6, -8.5], "y", 0.52);
    gauge(`${id}-PG-1`, [inlet, 8.0, -18]);
  });

  PLANT.towers.forEach(({ id, position: [x] }, i) => {
    const needs = { needs: [id], anyOf: condenser.anyOf };
    pipe(`${id}-HOT`, [[x + 4, 9, -39], [x + 4, 13.4, -39], [x + 4, 13.4, -42], [x + 4, 29.5, -42], [x + 4, 29.5, -48.8]], 0.58, "CDWR", needs);
    pipe(`${id}-COLD`, [[x - 4, 21.8, -48.4], [x - 4, 21.8, -42], [x - 4, 13.4, -42], [x - 4, 13.4, -34], [x - 4, 9, -34]], 0.58, "CDWS", needs);
    valve(`${id}-BV-1`, [x - 4, 18, -42], "y", 0.58);
    valve(`${id}-MBV-1`, [x + 4, 20, -42], "y", 0.58, "motor");
    gauge(`BASIN0${i + 1}-L`, [x - 4, 22.3, -45.6]);
  });

  buildSupports(fittings);
  return rules;
}

/** Goal-post frames under the headers and single posts under long branches. */
function buildSupports(g) {
  const goalpost = (x, z0, z1, beamY) => {
    [z0, z1].forEach((z) => {
      box(g, [0.5, beamY, 0.5], [x, beamY / 2, z], S.galvanised);
      box(g, [1.3, 0.12, 1.3], [x, 0.06, z], S.darkSteel);
    });
    box(g, [0.55, 0.5, Math.abs(z1 - z0) + 0.9], [x, beamY, (z0 + z1) / 2], S.galvanised);
  };
  const post = (x, z, y, r, axis = "z") => {
    box(g, [0.4, y - r, 0.4], [x, (y - r) / 2, z], S.galvanised);
    box(g, [1.2, 0.12, 1.2], [x, 0.06, z], S.darkSteel);
    box(g, [r * 3.4, 0.22, 0.6], [x, y - r - 0.08, z], S.galvanised);
    ring(g, r * 1.08, 0.06, [x, y, z], S.darkSteel, axis, 18);
  };
  [-33, -9.5, 13, 30].forEach((x) => goalpost(x, 34, 42, 7.65));
  [-48, -30, -10, 10, 28, 46].forEach((x) => goalpost(x, 60.2, 67.8, 7.95));
  [-38, -14, 12, 38].forEach((x) => goalpost(x, -32, -41, 7.6));
  [66, 74].forEach((x) => goalpost(x, 68.8, 71.2, 8.05));
  [66, 74].forEach((x) => post(x, 74, 12.4, 0.72, "x"));
  PLANT.chillers.forEach(({ position: [x] }) => {
    [17, 29].forEach((z) => post(x + 8.3, z, 12.4, 0.5));
    [-17, -28].forEach((z) => post(x + 8.3, z, 12.4, 0.52));
    post(x - 8.3, -20.5, 7.5, 0.56);
    post(x - 1.9, 34.6, 2.1, 0.56);
    post(x - 1.9, -32.2, 2.1, 0.56);
  });
  PLANT.fcus.forEach(({ position: [x] }) => [78, 94].forEach((z) => {
    box(g, [0.36, 12, 0.36], [x - 1.8, 6, z], S.galvanised);
    box(g, [2.2, 0.2, 0.4], [x - 1.8, 12.05, z], S.galvanised);
    box(g, [1.1, 0.12, 1.1], [x - 1.8, 0.06, z], S.darkSteel);
  }));
}
