import * as THREE from "three";
import { MeshBVH, acceleratedRaycast } from "three-mesh-bvh";
import { STATUS } from "./config";

/*
 * Equipment is authored as ordinary Groups/Meshes whose "material" is a plain
 * PBR descriptor (see surface()). batchGroup() bakes all of it into ONE geometry
 * with colour / roughness / metalness / equipment-id stored per vertex, so the
 * whole plant costs one draw call instead of ~1500. Highlight, dimming, flow and
 * status are read from a small per-id texture, so changing them never touches
 * a material.
 */

const surfaceCache = new Map();
export function surface(color, roughness = 0.5, metalness = 0, glow = 0) {
  const key = `${color}|${roughness}|${metalness}|${glow}`;
  if (!surfaceCache.has(key)) {
    surfaceCache.set(key, { color: new THREE.Color(color), roughness, metalness, glow });
  }
  return surfaceCache.get(key);
}

const MAX_IDS = 1024;
const STATUS_CODE = { [STATUS.WORKING]: 80, [STATUS.STANDBY]: 160, [STATUS.FAULT]: 255 };
export const HIGHLIGHT = { NONE: 0, HOVER: 85, FLOW: 170, SELECTED: 255 };

/** id -> texel. R: highlight, G: water moving, B: dimmed, A: status lamp. */
export class PlantState {
  constructor() {
    this.ids = [null];
    this.index = new Map();
    this.data = new Uint8Array(MAX_IDS * 4);
    this.texture = new THREE.DataTexture(this.data, MAX_IDS, 1);
    this.texture.needsUpdate = true;
  }

  indexOf(id) {
    if (!id) return 0;
    let i = this.index.get(id);
    if (i === undefined) {
      i = this.ids.length;
      if (i >= MAX_IDS) throw new Error("PlantState: too many equipment ids");
      this.ids.push(id);
      this.index.set(id, i);
    }
    return i;
  }

  update(resolve) {
    for (let i = 1; i < this.ids.length; i += 1) {
      const s = resolve(this.ids[i]);
      this.data[i * 4] = s.highlight;
      this.data[i * 4 + 1] = s.flowing ? 255 : 0;
      this.data[i * 4 + 2] = s.dimmed ? 255 : 0;
      this.data[i * 4 + 3] = STATUS_CODE[s.status] ?? 0;
    }
    this.texture.needsUpdate = true;
  }
}

const VERTEX_PARS = /* glsl */ `
attribute vec3 aPbr;
attribute float aId;
uniform sampler2D uState;
varying vec3 vPbr;
varying vec4 vState;
varying vec3 vW;
#ifdef FLOW
attribute vec3 aFlow;
varying vec3 vFlow;
#endif
`;

const FRAGMENT_PARS = /* glsl */ `
uniform float uPhase;
uniform float uFlowOn;
varying vec3 vPbr;
varying vec4 vState;
varying vec3 vW;
#ifdef FLOW
varying vec3 vFlow;
#endif
float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float wearNoise(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z);
}
`;

const FRAGMENT_COLOR = /* glsl */ `
#include <color_fragment>
float wear = wearNoise(vW * .8) * .6 + wearNoise(vW * 3.7) * .4;
diffuseColor.rgb *= mix(.84, 1.06, wear);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .31, .28), smoothstep(2.6, 0., vW.y) * .22 * wear);
float flowMark = 0.;
#ifdef FLOW
if (vFlow.z > 0.) {
  float side = abs(fract(vFlow.y * 2.) - .5) * 2.;
  float spacing = 4.5 + vFlow.z * 5.;
  float f = fract((vFlow.x + side * vFlow.z * 1.3) / spacing - uPhase);
  flowMark = smoothstep(.0, .02, f) * smoothstep(.15, .12, f) * vState.g * uFlowOn;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.9), flowMark * (vState.r > .5 && vState.r < .9 ? .85 : .5));
}
#endif
float lumaD = dot(diffuseColor.rgb, vec3(.3, .59, .11));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(lumaD * .55 + .06), vState.b * .8);
`;

const FRAGMENT_EMISSIVE = /* glsl */ `
#include <emissivemap_fragment>
if (vPbr.z > .99) {
  vec3 lamp = vState.a > .9 ? vec3(1., .06, .04) : vState.a > .5 ? vec3(1., .5, .04) : vState.a > .2 ? vec3(.08, 1., .25) : vec3(.0);
  diffuseColor.rgb = lamp * .2;
  totalEmissiveRadiance += lamp * .9;
} else {
  totalEmissiveRadiance += vColor.rgb * vPbr.z * 4.;
}
float rim = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 2.);
vec3 hl = vState.r > .9 ? vec3(.05, .28, 1.) * (.35 + rim) : vState.r > .5 ? vec3(.02, .4, .75) * (.10 + rim * .5) : vState.r > .2 ? vec3(.1, .5, .9) * (.12 + rim * .5) : vec3(0.);
totalEmissiveRadiance += hl;
totalEmissiveRadiance += diffuseColor.rgb * flowMark * (vState.r > .5 && vState.r < .9 ? .9 : .12);
`;

export function createPlantMaterial(uniforms, withFlow) {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true });
  if (withFlow) material.defines.FLOW = "";
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = VERTEX_PARS + shader.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      vPbr = aPbr;
      vState = texelFetch(uState, ivec2(int(aId + .5), 0), 0);
      vW = (modelMatrix * vec4(position, 1.)).xyz;
      #ifdef FLOW
      vFlow = aFlow;
      #endif`,
    );
    shader.fragmentShader = FRAGMENT_PARS + shader.fragmentShader
      .replace("#include <color_fragment>", FRAGMENT_COLOR)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = clamp(vPbr.x + (.5 - wear) * .3, .07, 1.);")
      .replace("#include <metalnessmap_fragment>", "float metalnessFactor = vPbr.y * (1. - flowMark * .8);")
      .replace("#include <emissivemap_fragment>", FRAGMENT_EMISSIVE);
  };
  material.customProgramCacheKey = () => (withFlow ? "plant-flow" : "plant");
  return material;
}

function idOf(object, root) {
  for (let o = object; o && o !== root.parent; o = o.parent) {
    if (o.userData.id) return o.userData.id;
  }
  return null;
}

/** Bakes every mesh under `root` into a single mesh. Source geometries are released. */
export function batchGroup(root, state, material, { pickable = false } = {}) {
  root.updateMatrixWorld(true);
  const parts = [];
  let vertices = 0;
  let indices = 0;
  root.traverse((o) => {
    if (!o.isMesh) return;
    parts.push(o);
    vertices += o.geometry.attributes.position.count;
    indices += o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count;
  });

  const withFlow = "FLOW" in material.defines;
  const position = new Float32Array(vertices * 3);
  const normal = new Float32Array(vertices * 3);
  const color = new Uint16Array(vertices * 3);
  const pbr = new Uint8Array(vertices * 3);
  const ids = new Uint16Array(vertices);
  const flow = withFlow ? new Float32Array(vertices * 3) : null;
  const index = new Uint32Array(indices);

  const v = new THREE.Vector3();
  const normalMatrix = new THREE.Matrix3();
  let vo = 0;
  let io = 0;
  for (const part of parts) {
    const { geometry, material: s } = part;
    const p = geometry.attributes.position;
    const n = geometry.attributes.normal;
    const f = withFlow ? geometry.attributes.aFlow : null;
    const id = state.indexOf(idOf(part, root));
    normalMatrix.getNormalMatrix(part.matrixWorld);
    for (let i = 0; i < p.count; i += 1) {
      const k = (vo + i) * 3;
      v.fromBufferAttribute(p, i).applyMatrix4(part.matrixWorld).toArray(position, k);
      v.fromBufferAttribute(n, i).applyMatrix3(normalMatrix).normalize().toArray(normal, k);
      color[k] = s.color.r * 65535;
      color[k + 1] = s.color.g * 65535;
      color[k + 2] = s.color.b * 65535;
      pbr[k] = s.roughness * 255;
      pbr[k + 1] = s.metalness * 255;
      pbr[k + 2] = s.glow * 255;
      ids[vo + i] = id;
      if (f) {
        flow[k] = f.getX(i);
        flow[k + 1] = f.getY(i);
        flow[k + 2] = f.getZ(i);
      }
    }
    const gi = geometry.index;
    const count = gi ? gi.count : p.count;
    for (let i = 0; i < count; i += 1) index[io + i] = vo + (gi ? gi.getX(i) : i);
    vo += p.count;
    io += count;
    geometry.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute("position", new THREE.BufferAttribute(position, 3));
  merged.setAttribute("normal", new THREE.BufferAttribute(normal, 3));
  merged.setAttribute("color", new THREE.BufferAttribute(color, 3, true));
  merged.setAttribute("aPbr", new THREE.BufferAttribute(pbr, 3, true));
  merged.setAttribute("aId", new THREE.BufferAttribute(ids, 1));
  if (flow) merged.setAttribute("aFlow", new THREE.BufferAttribute(flow, 3));
  merged.setIndex(new THREE.BufferAttribute(index, 1));

  const mesh = new THREE.Mesh(merged, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.matrixAutoUpdate = false;
  if (pickable) {
    merged.boundsTree = new MeshBVH(merged);
    mesh.raycast = acceleratedRaycast;
  }
  return mesh;
}

export function idFromHit(hit, state) {
  return state.ids[hit.object.geometry.attributes.aId.getX(hit.face.a)] ?? null;
}
