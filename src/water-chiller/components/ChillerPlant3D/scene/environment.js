import * as THREE from "three";
import { HALL } from "./config";
import { surface } from "./batch";
import { S, box, cyl, handrail, rbox, strut } from "./primitives";

const { x0, x1, z0, z1, wallH, deckH } = HALL;

/**
 * Axis-aligned wall/slab quads with world-scaled UVs, merged per material.
 * Hall walls are single sided and face inward, which gives a cutaway view from
 * outside and a fully enclosed room from inside without any fading logic.
 */
class QuadBatch {
  constructor(tile) {
    this.tile = tile;
    this.position = [];
    this.normal = [];
    this.uv = [];
    this.index = [];
  }

  /** Quad from `origin` spanned by u and v; it faces u x v. */
  quad(origin, u, v) {
    const o = new THREE.Vector3(...origin);
    const uv = new THREE.Vector3(...u);
    const vv = new THREE.Vector3(...v);
    const n = uv.clone().cross(vv).normalize();
    const base = this.position.length / 3;
    const [lu, lv] = [uv.length() / this.tile, vv.length() / this.tile];
    [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([a, b]) => {
      const p = o.clone().addScaledVector(uv, a).addScaledVector(vv, b);
      this.position.push(p.x, p.y, p.z);
      this.normal.push(n.x, n.y, n.z);
      this.uv.push(a * lu, b * lv);
    });
    this.index.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  /** Four outward walls and a roof. */
  block(cx, cz, w, d, h, y = 0) {
    const [a, b, c, e] = [cx - w / 2, cx + w / 2, cz - d / 2, cz + d / 2];
    this.quad([a, y, e], [w, 0, 0], [0, h, 0]);
    this.quad([b, y, c], [-w, 0, 0], [0, h, 0]);
    this.quad([b, y, e], [0, 0, -d], [0, h, 0]);
    this.quad([a, y, c], [0, 0, d], [0, h, 0]);
    this.quad([a, y + h, e], [w, 0, 0], [0, 0, -d]);
  }

  mesh(material, castShadow = false) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.position, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.normal, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.index);
    const mesh = new THREE.Mesh(g, material);
    mesh.receiveShadow = true;
    mesh.castShadow = castShadow;
    return mesh;
  }
}

function signTexture(lines, background = "#0b4f8a") {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 1024, 192);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 1000, 168);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "600 84px 'Segoe UI', Arial, sans-serif";
  ctx.fillText(lines, 512, 100);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function sign(scene, text, position, rotationY, width) {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, (width * 192) / 1024),
    new THREE.MeshStandardMaterial({ map: signTexture(text), roughness: 0.5 }),
  );
  mesh.position.set(...position);
  mesh.rotation.y = rotationY;
  scene.add(mesh);
}

/** Walls, yard and neighbouring buildings. `textures.load(name, srgb)` returns a tiled map. */
export function buildShell(scene, textures) {
  const concrete = new QuadBatch(16);
  const cladding = new QuadBatch(11);
  const glass = new QuadBatch(20);
  const W = x1 - x0;
  const D = z1 - z0;

  // Side walls: concrete dado, cladding, window band, cladding.
  const side = (batch, y, h) => {
    batch.quad([x0, y, z1], [0, 0, -D], [0, h, 0]);
    batch.quad([x1, y, z0], [0, 0, D], [0, h, 0]);
  };
  side(concrete, 0, 5);
  side(cladding, 5, 8);
  side(glass, 13, 8);
  side(cladding, 21, wallH - 21);
  // Back wall stops at the tower deck; it is louvred/open above for air intake.
  concrete.quad([x0, 0, z0], [W, 0, 0], [0, deckH - 1, 0]);

  // Annex carrying the cooling towers.
  concrete.block(0, -62.5, 96, 36, deckH);
  // Neighbouring buildings, softened by haze.
  [[-150, -120, 90, 60, 34], [30, -210, 130, 60, 42], [170, -90, 60, 110, 30], [-190, 40, 70, 120, 26], [210, 90, 80, 100, 36], [-120, -230, 70, 70, 56], [130, -250, 60, 60, 64]]
    .forEach(([x, z, w, d, h]) => cladding.block(x, z, w, d, h, -0.2));

  const wallMat = new THREE.MeshStandardMaterial({
    map: textures.load("concrete_wall_008_diff", true),
    normalMap: textures.load("concrete_wall_008_nor_gl"),
    color: "#f2f1ee",
    roughness: 0.88,
  });
  const claddingMat = new THREE.MeshStandardMaterial({
    normalMap: textures.load("box_profile_metal_sheet_nor_gl"),
    color: "#a9b6bd",
    roughness: 0.48,
    metalness: 0.2,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: "#b9d3dc", transparent: true, opacity: 0.16, roughness: 0.04, metalness: 0.2, depthWrite: false,
  });
  scene.add(concrete.mesh(wallMat, true), cladding.mesh(claddingMat), glass.mesh(glassMat));

  // Yard, with a hole-free plane kept just below the hall slab.
  const asphalt = textures.load("asphalt_02_diff", true);
  const asphaltArm = textures.load("asphalt_02_arm");
  [asphalt, asphaltArm].forEach((t) => t.repeat.set(70, 70));
  const yard = new THREE.Mesh(
    new THREE.PlaneGeometry(1600, 1600),
    new THREE.MeshStandardMaterial({ map: asphalt, roughnessMap: asphaltArm, color: "#c4c2be", roughness: 1 }),
  );
  yard.rotation.x = -Math.PI / 2;
  yard.position.y = -0.35;
  yard.receiveShadow = true;
  scene.add(yard);

  sign(scene, "CHILLED WATER PLANT", [53, 12.4, z0 + 0.4], 0, 14);
  sign(scene, "MCC / VFD PANELS", [x0 + 0.12, 10.4, 14], Math.PI / 2, 15);
  sign(scene, "THERMAL STORAGE", [x1 - 0.12, 10.4, 84], -Math.PI / 2, 18);
  return { yard };
}

/** Untextured details that go into the shared equipment batch. */
export function buildFixtures(g) {
  const mullion = surface("#5a646c", 0.5, 0.4);

  // Columns, girts and mullions along both side walls.
  for (let z = z0 + 1; z <= z1; z += 16.4) {
    [[x0 + 0.7, 1], [x1 - 0.7, -1]].forEach(([x]) => {
      box(g, [1.3, wallH, 0.2], [x, wallH / 2, z - 0.6], S.frame);
      box(g, [1.3, wallH, 0.2], [x, wallH / 2, z + 0.6], S.frame);
      box(g, [0.2, wallH, 1.2], [x, wallH / 2, z], S.frame);
      box(g, [2, 0.7, 2.2], [x, 0.35, z], S.concrete);
    });
  }
  [x0 + 0.25, x1 - 0.25].forEach((x) => {
    [13, 17, 21].forEach((y) => box(g, [0.35, 0.3, z1 - z0], [x, y, (z0 + z1) / 2], mullion));
    for (let z = z0 + 3; z < z1; z += 4.1) box(g, [0.25, 8, 0.16], [x, 17, z], mullion);
  });
  // Coping on the open back wall.
  rbox(g, [x1 - x0, 0.6, 1.2], [(x0 + x1) / 2, deckH - 0.8, z0], S.panelGrey, 0.08);

  // Roller door, personnel doors and wall-mounted extinguishers.
  rbox(g, [17, 0.9, 1.0], [70, 13.4, z0 + 0.5], S.frame, 0.08);
  for (let y = 0.3; y < 13; y += 0.55) box(g, [16, 0.46, 0.22], [70, y + 0.1, z0 + 0.2], S.panelGrey);
  [61.7, 78.3].forEach((x) => box(g, [0.5, 13, 0.6], [x, 6.5, z0 + 0.3], S.yellow));
  [52, 88].forEach((x) => {
    box(g, [4.3, 7.8, 0.3], [x, 3.9, z0 + 0.15], S.frame);
    box(g, [3.7, 7.4, 0.36], [x, 3.7, z0 + 0.18], surface("#2c6a4f", 0.5));
    box(g, [0.9, 0.14, 0.3], [x + 1.2, 3.6, z0 + 0.45], S.stainless);
    box(g, [2.4, 0.9, 0.2], [x, 8.6, z0 + 0.15], surface("#0d7a3f", 0.4, 0, 0.2));
  });
  [[48, z0 + 0.7], [84, z0 + 0.7], [x0 + 1, 40], [x0 + 1, 100]].forEach(([x, z]) => {
    cyl(g, 0.42, 1.7, [x, 3.4, z], S.red, "y", 18);
    cyl(g, 0.16, 0.4, [x, 4.4, z], S.rubber, "y", 10);
  });

  // MCC / VFD line-up on the west wall.
  for (let i = 0; i < 9; i += 1) {
    const z = 1 + i * 3.3;
    rbox(g, [2.6, 7.4, 3.2], [x0 + 3.2, 4.1, z], S.cabinet, 0.08);
    box(g, [0.05, 6.6, 0.06], [x0 + 4.52, 4.1, z + 1.35], S.darkSteel);
    box(g, [0.06, 0.6, 1.0], [x0 + 4.53, 6.4, z], S.screen);
    [[-0.6, "#18b24a"], [0, "#d8a015"], [0.6, "#c22"]].forEach(([dz, c], k) =>
      cyl(g, 0.12, 0.1, [x0 + 4.54, 5.5, z + dz], surface(c, 0.3, 0, k === 0 ? 0.5 : 0), "x", 12));
    box(g, [0.14, 0.9, 0.14], [x0 + 4.6, 3.8, z + 1.0], S.rubber);
  }
  rbox(g, [3.2, 0.4, 30.4], [x0 + 3.2, 0.2, 14.2], S.concrete, 0.05);

  // Ladder-type cable trays along the west and back walls.
  const tray = (from, to, axis) => {
    [-0.8, 0.8].forEach((o) => strut(g, axis === "z" ? [from[0] + o, from[1], from[2]] : [from[0], from[1], from[2] + o], axis === "z" ? [to[0] + o, to[1], to[2]] : [to[0], to[1], to[2] + o], 0.2, S.galvanised));
    const n = Math.floor(Math.hypot(to[0] - from[0], to[2] - from[2]) / 2);
    for (let i = 0; i <= n; i += 1) {
      const t = i / n;
      box(g, axis === "z" ? [1.6, 0.08, 0.2] : [0.2, 0.08, 1.6], [from[0] + (to[0] - from[0]) * t, from[1], from[2] + (to[2] - from[2]) * t], S.galvanised);
    }
    [-0.4, -0.1, 0.25].forEach((o) => strut(g, axis === "z" ? [from[0] + o, from[1] + 0.2, from[2]] : [from[0], from[1] + 0.2, from[2] + o], axis === "z" ? [to[0] + o, to[1] + 0.2, to[2]] : [to[0], to[1] + 0.2, to[2] + o], 0.24, S.rubber));
  };
  tray([x0 + 2.6, 11.8, z0 + 2], [x0 + 2.6, 11.8, z1 - 4], "z");

  // Bollards protect the tanks, headers and door.
  [[50, 75], [50, 93], [62, 95], [78, 95], [92, 93], [60, -36], [80, -36], [-52, 60], [-52, 68], [-44, 36], [-44, 40]].forEach(([x, z]) => {
    cyl(g, 0.42, 3.4, [x, 1.7, z], S.yellow, "y", 16);
    [1.4, 2.4].forEach((y) => cyl(g, 0.44, 0.4, [x, y, z], S.rubber, "y", 16));
  });

  // Tower deck edge protection and kerb.
  handrail(g, [[-46.5, deckH, -45.4], [-46.5, deckH, -79.4], [46.5, deckH, -79.4], [46.5, deckH, -45.4]]);
  [-13, 13].forEach((x) => handrail(g, [[x - 8, deckH, -45.4], [x + 8, deckH, -45.4]]));

  // Yard: light masts, kerbs and the road past the building.
  [[-80, -20], [-80, 80], [122, -20], [122, 80], [-40, 160], [90, 160]].forEach(([x, z]) => {
    cyl(g, [0.3, 0.5], 40, [x, 19.7, z], S.galvanised, "y", 10);
    box(g, [4, 0.4, 1.4], [x + (x < 0 ? 2 : -2), 39.6, z], S.darkSteel);
  });
  rbox(g, [x1 - x0 + 3, 0.5, 1.0], [(x0 + x1) / 2, -0.15, z1 + 0.5], S.concrete, 0.08);
  [x0 - 1, x1 + 1].forEach((x) => rbox(g, [1.0, 0.5, z1 - z0 + 2], [x, -0.15, (z0 + z1) / 2], S.concrete, 0.08));
  for (let x = -200; x < 240; x += 14) box(g, [7, 0.03, 0.5], [x, -0.32, 178], S.panel);
  [160, 196].forEach((z) => box(g, [460, 0.03, 0.45], [20, -0.32, z], S.panel));
}

/** Roof steelwork, high-bay lamps and ducts; only shown when the camera is indoors. */
export function buildRoof(g) {
  const lamp = surface("#fff6e2", 0.4, 0, 0.98);
  const [bottom, top] = [22.6, 26.2];
  for (let z = z0 + 10; z <= z1; z += 16.4) {
    strut(g, [x0, top, z], [x1, top, z], 0.5, S.frame);
    strut(g, [x0, bottom, z], [x1, bottom, z], 0.45, S.frame);
    for (let x = x0, i = 0; x < x1 - 1; x += 6, i += 1) {
      strut(g, [x, i % 2 ? top : bottom, z], [Math.min(x + 6, x1), i % 2 ? bottom : top, z], 0.24, S.frame);
    }
    for (let x = x0 + 14; x < x1; x += 27) {
      cyl(g, [0.5, 1.5], 1.2, [x, 21.4, z], S.darkSteel, "y", 22);
      cyl(g, 1.35, 0.1, [x, 20.8, z], lamp, "y", 22);
    }
  }
  for (let x = x0 + 9; x < x1; x += 13.5) box(g, [0.3, 0.5, z1 - z0 - 8], [x, 26.6, (z0 + z1) / 2 + 4], S.frame);
  // Spiral ventilation ducts.
  [-54, 93].forEach((x) => {
    cyl(g, 1.8, z1 - z0 - 14, [x, 19.6, (z0 + z1) / 2], S.galvanised, "z", 26);
    for (let z = z0 + 12; z < z1 - 8; z += 6) cyl(g, 1.88, 0.2, [x, 19.6, z], S.steel, "z", 26);
  });
}

/** Down-facing deck with skylight gaps. Culled from above, so it never hides the plant. */
export function buildRoofDeck(textures) {
  const deck = new QuadBatch(11);
  const strips = [[-34, -4], [4, 34], [42, 72], [80, z1]];
  strips.forEach(([a, b]) => deck.quad([x0, wallH, a], [x1 - x0, 0, 0], [0, 0, b - a]));
  return deck.mesh(new THREE.MeshStandardMaterial({
    normalMap: textures.load("box_profile_metal_sheet_nor_gl"),
    color: "#c3cbcf",
    roughness: 0.6,
    metalness: 0.2,
  }));
}
