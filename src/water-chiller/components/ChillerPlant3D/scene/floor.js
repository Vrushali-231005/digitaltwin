import * as THREE from "three";
import { HALL, PLANT } from "./config";

const { x0, x1, z0, z1 } = HALL;
const W = x1 - x0;
const D = z1 - z0;

function canvas2d(size) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.scale(size / W, size / D);
  ctx.translate(-x0, -z0);
  return { canvas, ctx };
}

function toTexture(canvas, srgb) {
  const t = new THREE.CanvasTexture(canvas);
  t.flipY = false;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Painted walkways, safety lines and hazard hatching (alpha = paint coverage). */
function paintTexture() {
  const { canvas, ctx } = canvas2d(2048);
  const aisle = (x, z, w, d) => {
    ctx.fillStyle = "rgba(58,104,84,.72)";
    ctx.fillRect(x, z, w, d);
    ctx.strokeStyle = "rgba(226,172,18,.95)";
    ctx.lineWidth = 0.45;
    ctx.strokeRect(x, z, w, d);
  };
  aisle(-54, -40, 6.5, 158);
  aisle(-47.5, -21.5, 97, 5.5);
  aisle(-47.5, 70, 91, 6);
  aisle(-47.5, 95, 143, 5);
  const hatch = (x, z, w, d) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, z, w, d);
    ctx.clip();
    ctx.strokeStyle = "rgba(226,172,18,.95)";
    ctx.lineWidth = 0.6;
    for (let k = -d; k < w + d; k += 1.8) {
      ctx.beginPath();
      ctx.moveTo(x + k, z);
      ctx.lineTo(x + k - d, z + d);
      ctx.stroke();
    }
    ctx.restore();
  };
  hatch(-57, -1, 2.2, 30.4);
  hatch(61, -43, 18, 5);
  ctx.strokeStyle = "rgba(226,172,18,.95)";
  ctx.lineWidth = 0.35;
  PLANT.chillers.forEach(({ position: [x, , z] }) => ctx.strokeRect(x - 11.4, z - 6.8, 22.8, 13.6));
  PLANT.storageTanks.forEach(({ position: [x, , z] }) => ctx.strokeRect(x - 8.4, z - 8.4, 16.8, 16.8));
  // Trench drains in front of the pump rows.
  ctx.fillStyle = "rgba(28,31,34,.92)";
  [[-44, 18.4, 66, 0.9], [-44, -30.6, 66, 0.9], [-26, 58.4, 52, 0.9]].forEach((r) => ctx.fillRect(...r));
  ctx.fillStyle = "rgba(120,126,130,.9)";
  for (let x = -44; x < 22; x += 0.7) {
    ctx.fillRect(x, 18.5, 0.25, 0.7);
    ctx.fillRect(x, -30.5, 0.25, 0.7);
  }
  // Slab saw-cut joints.
  ctx.fillStyle = "rgba(40,40,40,.35)";
  for (let x = x0 + 18; x < x1; x += 18) ctx.fillRect(x, z0, 0.12, D);
  for (let z = z0 + 18; z < z1; z += 18) ctx.fillRect(x0, z, W, 0.12);
  return toTexture(canvas, true);
}

/** Soft contact occlusion under equipment, baked once instead of running SSAO. */
function contactTexture() {
  const { canvas, ctx } = canvas2d(1024);
  ctx.fillStyle = "#fff";
  ctx.fillRect(x0, z0, W, D);
  const px = 1024 / W;
  const blob = (x, z, w, d, blur, strength) => {
    // Draw off-canvas and keep only the (blurred) shadow.
    ctx.shadowColor = `rgba(0,0,0,${strength})`;
    ctx.shadowBlur = blur * px;
    ctx.shadowOffsetX = 4000;
    ctx.fillStyle = "#000";
    ctx.fillRect(x - w / 2 - 4000 / px, z - d / 2, w, d);
  };
  const each = (items, w, d, blur = 3, s = 0.75) => items.forEach(({ position: [x, , z] }) => blob(x, z, w, d, blur, s));
  each(PLANT.chillers, 20, 10.6, 4);
  each(PLANT.primaryPumps, 10, 4.6);
  each(PLANT.condenserPumps, 10, 4.6);
  each(PLANT.secondaryPumps, 4.6, 10);
  each(PLANT.ahus, 11.4, 6.6);
  each(PLANT.fcus, 7.4, 4.2);
  each(PLANT.storageTanks, 14, 14, 4);
  each([PLANT.expansionTank], 6.4, 6.4);
  each([PLANT.airSeparator], 3.2, 3.2, 2);
  each([PLANT.chemicalPot], 6.6, 5);
  blob(x0 + 3.2, 14.2, 3.6, 30.4, 3, 0.8);
  blob(x0, (z0 + z1) / 2, 2, D, 5, 0.6);
  blob(x1, (z0 + z1) / 2, 2, D, 5, 0.6);
  blob((x0 + x1) / 2, z0, W, 2, 5, 0.6);
  return toTexture(canvas, false);
}

/**
 * Polished-concrete slab with a true planar reflection. The mirrored view goes to a
 * mip-mapped half-float target; sampling a mip chosen from surface roughness gives a
 * blurry, physically plausible sheen that replaces the environment-map specular.
 */
export class ReflectiveFloor {
  constructor(textures) {
    this.target = new THREE.WebGLRenderTarget(512, 288, {
      type: THREE.HalfFloatType,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
    });
    this.camera = new THREE.PerspectiveCamera();
    this.matrix = new THREE.Matrix4();
    this.uniforms = {
      tReflection: { value: this.target.texture },
      uReflectionMatrix: { value: this.matrix },
      tPaint: { value: paintTexture() },
      tContact: { value: contactTexture() },
      uHall: { value: new THREE.Vector4(x0, z0, W, D) },
    };

    const [map, normalMap, arm] = [
      textures.load("concrete_floor_worn_001_diff", true),
      textures.load("concrete_floor_worn_001_nor_gl"),
      textures.load("concrete_floor_worn_001_arm"),
    ];
    [map, normalMap, arm].forEach((t) => t.repeat.set(W / 20, D / 20));
    const material = new THREE.MeshStandardMaterial({
      map, normalMap, roughnessMap: arm, color: "#d8d6d0", roughness: 0.62, normalScale: new THREE.Vector2(0.35, 0.35),
    });
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, this.uniforms);
      shader.vertexShader = `uniform mat4 uReflectionMatrix; varying vec4 vMirror; varying vec3 vW;\n${shader.vertexShader}`
        .replace("#include <begin_vertex>", `#include <begin_vertex>
          vW = (modelMatrix * vec4(position, 1.)).xyz;
          vMirror = uReflectionMatrix * vec4(vW, 1.);`);
      shader.fragmentShader = `
        uniform sampler2D tReflection, tPaint, tContact; uniform vec4 uHall;
        varying vec4 vMirror; varying vec3 vW;\n${shader.fragmentShader}`
        .replace("#include <map_fragment>", `#include <map_fragment>
          vec2 hallUv = (vW.xz - uHall.xy) / uHall.zw;
          vec4 paint = texture2D(tPaint, hallUv);
          float contact = texture2D(tContact, hallUv).r;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .61, .58), .35) * 1.25;
          float grit = diffuseColor.g;
          diffuseColor.rgb = mix(diffuseColor.rgb, paint.rgb * (.55 + grit * .8), paint.a * .9);
          diffuseColor.rgb *= mix(.38, 1., contact);`)
        .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
          roughnessFactor = mix(roughnessFactor, roughnessFactor * .75, paint.a);`)
        .replace("#include <opaque_fragment>", `
          vec2 mirrorUv = vMirror.xy / vMirror.w + (normal.xy - normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz).xy) * .035;
          float lod = roughnessFactor * 3.4;
          vec2 texel = exp2(lod) * .6 / vec2(textureSize(tReflection, 0));
          vec3 mirror = (textureLod(tReflection, mirrorUv + texel * vec2(-.5, -.25), lod).rgb
                       + textureLod(tReflection, mirrorUv + texel * vec2(.5, -.25), lod).rgb
                       + textureLod(tReflection, mirrorUv + texel * vec2(-.25, .5), lod).rgb
                       + textureLod(tReflection, mirrorUv + texel * vec2(.25, .5), lod).rgb) * .25;
          float facing = saturate(dot(normal, normalize(vViewPosition)));
          float fresnel = .05 + .95 * pow(1. - facing, 5.);
          float gloss = 1. - roughnessFactor * .55;
          outgoingLight += min(mirror, vec3(4.)) * min(fresnel * gloss + .07, .85) * mix(.55, 1., contact) - reflectedLight.indirectSpecular;
          #include <opaque_fragment>`);
    };
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, D), material);
    this.mesh.rotation.x = -Math.PI / 2;
    this.mesh.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2);
    this.mesh.receiveShadow = true;
  }

  setSize(width, height) {
    this.target.setSize(Math.max(2, Math.round(width)), Math.max(2, Math.round(height)));
  }

  render(renderer, scene, camera, hidden) {
    const mirror = this.camera;
    const e = camera.matrixWorld.elements;
    mirror.position.set(e[12], -e[13], e[14]);
    mirror.up.set(e[4], -e[5], e[6]);
    mirror.lookAt(e[12] - e[8], -(e[13] - e[9]), e[14] - e[10]);
    mirror.updateMatrixWorld();
    mirror.projectionMatrix.copy(camera.projectionMatrix);
    mirror.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    this.matrix.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
      .multiply(mirror.projectionMatrix)
      .multiply(mirror.matrixWorldInverse);

    const skipped = [this.mesh, ...hidden].filter((o) => o.visible);
    skipped.forEach((o) => { o.visible = false; });
    renderer.setRenderTarget(this.target);
    renderer.clear();
    renderer.render(scene, mirror);
    renderer.setRenderTarget(null);
    skipped.forEach((o) => { o.visible = true; });
  }

  dispose() {
    this.target.dispose();
  }
}
