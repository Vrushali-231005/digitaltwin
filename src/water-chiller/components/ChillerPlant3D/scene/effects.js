import * as THREE from "three";
import { PLANT } from "./config";
import { fanRotorGeometry } from "./equipment";
import { batchGroup } from "./batch";

const PUFFS = 26;

/** Vapour leaving each running tower: one Points object, animated on the GPU. */
export function createPlume(uniforms) {
  const n = PLANT.towers.length * PUFFS;
  const position = new Float32Array(n * 3);
  const seed = new Float32Array(n * 2);
  PLANT.towers.forEach(({ position: [x, y, z] }, t) => {
    for (let i = 0; i < PUFFS; i += 1) {
      const k = t * PUFFS + i;
      const a = i * 2.4;
      const r = Math.sqrt((i + 0.5) / PUFFS) * 3.2;
      position.set([x + Math.cos(a) * r, y + 11.4, z + Math.sin(a) * r], k * 3);
      seed.set([((i * 7) % PUFFS) / PUFFS + t * 0.013, t], k * 2);
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 2));
  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      attribute vec2 aSeed;
      uniform float uTime, uViewHeight; uniform vec3 uTowers;
      varying float vAlpha, vSeed;
      void main() {
        float life = fract(aSeed.x + uTime * .085);
        int t = int(aSeed.y + .5);
        float on = t == 0 ? uTowers.x : t == 1 ? uTowers.y : uTowers.z;
        vec3 p = position;
        p.y += life * 21.;
        p.x += life * life * 13. + sin(uTime * .5 + aSeed.x * 40.) * life * 1.5;
        p.z += cos(uTime * .4 + aSeed.x * 31.) * life * 1.5;
        vAlpha = on * smoothstep(0., .12, life) * pow(1. - life, 1.6) * .20;
        vSeed = aSeed.x * 50.;
        vec4 mv = viewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = min((5. + life * 13.) * projectionMatrix[1][1] * uViewHeight * .5 / -mv.z, 420.);
      }`,
    fragmentShader: /* glsl */ `
      varying float vAlpha, vSeed;
      void main() {
        vec2 q = gl_PointCoord - .5;
        float lump = sin(q.x * 13. + vSeed) * sin(q.y * 11. - vSeed * 1.7) * .09;
        float a = smoothstep(.5, .05, length(q) + lump) * vAlpha;
        if (a < .003) discard;
        gl_FragColor = vec4(vec3(.95, .97, 1.), a);
        #include <colorspace_fragment>
      }`,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return points;
}

/** Water sheeting down the tower fill, visible between the louvres. */
export function createTowerRain(uniforms) {
  const position = [];
  const uv = [];
  const tower = [];
  const index = [];
  PLANT.towers.forEach(({ position: [x, y, z] }, t) => {
    [5.95, -5.95].forEach((dz) => {
      const b = position.length / 3;
      const w = dz > 0 ? 9.1 : -9.1;
      [[-w, 0.1], [w, 0.1], [w, 5.2], [-w, 5.2]].forEach(([px, py]) => {
        position.push(x + px, y + py, z + dz);
        uv.push(px, py);
        tower.push(t);
      });
      index.push(b, b + 1, b + 2, b, b + 2, b + 3);
    });
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setAttribute("aTower", new THREE.Float32BufferAttribute(tower, 1));
  geometry.setIndex(index);
  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      attribute float aTower; uniform vec3 uTowers; varying vec2 vUv2; varying float vOn;
      void main() {
        vUv2 = uv; vOn = aTower < .5 ? uTowers.x : aTower < 1.5 ? uTowers.y : uTowers.z;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; varying vec2 vUv2; varying float vOn;
      float h(float n) { return fract(sin(n * 91.7) * 4375.5); }
      void main() {
        float c = floor(vUv2.x * 7.), r = h(c);
        float d = fract(vUv2.y * (.25 + r * .2) + uTime * (1.1 + r) + r * 9.);
        float col = smoothstep(.5, .1, abs(fract(vUv2.x * 7.) - .5));
        float a = vOn * col * (smoothstep(.0, .15, d) * smoothstep(.7, .2, d) * .75 + .12);
        gl_FragColor = vec4(vec3(.55, .78, .88), a);
        #include <colorspace_fragment>
      }`,
  });
  return new THREE.Mesh(geometry, material);
}

export function createFans(state, material) {
  const rotor = batchGroup(fanRotorGeometry(), state, material);
  return PLANT.towers.map(({ id, position: [x, y, z] }) => {
    const fan = rotor.clone();
    fan.matrixAutoUpdate = true;
    fan.position.set(x, y + 10.75, z);
    // Shadow maps are cached, so a spinning caster would leave a frozen shadow.
    fan.castShadow = false;
    fan.userData = { id, speed: 0 };
    return fan;
  });
}

const LABEL_FONT = "600 36px 'Segoe UI', Inter, sans-serif";
const LABEL_COLORS = { Working: "#22c55e", Standby: "#f59e0b", Fault: "#ef4444" };

/** Billboard tags showing id + live status colour. */
export function createLabels() {
  const group = new THREE.Group();
  const tags = [];
  const add = (item, height, scale = 7.5) => {
    const canvas = document.createElement("canvas");
    canvas.height = 72;
    const probe = canvas.getContext("2d");
    probe.font = LABEL_FONT;
    canvas.width = Math.ceil(probe.measureText(item.id).width) + 80;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, depthTest: false, transparent: true, toneMapped: false, fog: false }));
    sprite.scale.set((scale * canvas.width) / 290, (scale * 72) / 290, 1);
    sprite.position.set(item.position[0], item.position[1] + height, item.position[2]);
    sprite.renderOrder = 10;
    group.add(sprite);
    tags.push({ id: item.id, canvas, texture, sprite, size: sprite.scale.clone(), drawn: null });
  };
  PLANT.chillers.forEach((i) => add(i, 9.4, 9));
  [...PLANT.primaryPumps, ...PLANT.condenserPumps, ...PLANT.secondaryPumps].forEach((i) => add(i, 4.6, 6.6));
  PLANT.towers.forEach((i) => add(i, 15, 9));
  PLANT.ahus.forEach((i) => add(i, 6));
  PLANT.fcus.forEach((i) => add(i, 4.4, 6.6));
  PLANT.storageTanks.forEach((i) => add(i, 11.4, 8));
  add(PLANT.expansionTank, 8.6, 6);
  add(PLANT.chemicalPot, 5.6, 6);

  const update = (statusOf) => tags.forEach((tag) => {
    const status = statusOf(tag.id);
    if (tag.drawn === (status ?? "")) return;
    tag.drawn = status ?? "";
    const ctx = tag.canvas.getContext("2d");
    ctx.clearRect(0, 0, tag.canvas.width, 72);
    ctx.fillStyle = "rgba(12,20,32,.86)";
    ctx.beginPath();
    ctx.roundRect(3, 3, tag.canvas.width - 6, 66, 18);
    ctx.fill();
    ctx.fillStyle = LABEL_COLORS[status] ?? "#38bdf8";
    ctx.beginPath();
    ctx.arc(34, 36, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f8fafc";
    ctx.font = LABEL_FONT;
    ctx.textBaseline = "middle";
    ctx.fillText(tag.id, 58, 38);
    tag.texture.needsUpdate = true;
  });
  // Perspective-sized at a distance, but never larger than at 55 units up close.
  const fit = (camera) => tags.forEach(({ sprite, size }) => {
    sprite.scale.copy(size).multiplyScalar(Math.min(1, camera.position.distanceTo(sprite.position) / 55));
  });
  return { group, update, fit };
}
