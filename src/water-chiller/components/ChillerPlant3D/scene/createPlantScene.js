import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";
import { HALL, STATUS, SUN_DIR } from "./config";
import { HIGHLIGHT, PlantState, batchGroup, createPlantMaterial, idFromHit } from "./batch";
import { buildEquipment } from "./equipment";
import { buildPiping } from "./piping";
import { buildFixtures, buildRoof, buildRoofDeck, buildShell } from "./environment";
import { ReflectiveFloor } from "./floor";
import { createFans, createLabels, createPlume, createTowerRain } from "./effects";

const HDRI = `${import.meta.env.BASE_URL}hdri/kloofendal_48d_partly_cloudy_puresky_2k.hdr`;
const FOG = "#b4c6d6";

/* Wider, denser Vogel-disk PCF than three's default 5 taps: soft penumbrae without banding. */
function softenShadows() {
  const chunk = THREE.ShaderChunk.shadowmap_pars_fragment;
  const start = chunk.indexOf("shadow = (\n");
  const endToken = ") * 0.2;";
  const end = chunk.indexOf(endToken, start);
  if (start < 0 || end < 0) return; // already patched, or a three upgrade changed the chunk
  THREE.ShaderChunk.shadowmap_pars_fragment = `${chunk.slice(0, start)}shadow = 0.0;
    for ( int i = 0; i < 12; i ++ ) {
      shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 12, phi ) * radius, shadowCoord.z ) );
    }
    shadow /= 12.0;${chunk.slice(end + endToken.length)}`;
}

/** The raw sun texels would light everything a second time, without shadows. */
function clampSun(texture, limit = 12) {
  const { data } = texture.image;
  const max = THREE.DataUtils.toHalfFloat(limit);
  for (let i = 0; i < data.length; i += 1) if (data[i] > max && i % 4 !== 3) data[i] = max;
}

function createTextures(manager, renderer) {
  const loader = new THREE.TextureLoader(manager);
  const cache = new Map();
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return {
    load(name, srgb = false) {
      if (!cache.has(name)) {
        const t = loader.load(`${import.meta.env.BASE_URL}textures/${name}.jpg`);
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.anisotropy = anisotropy;
        if (srgb) t.colorSpace = THREE.SRGBColorSpace;
        cache.set(name, t);
      }
      return cache.get(name);
    },
  };
}

export function createPlantScene(mount, { onSelect, onHover, onReady }) {
  let disposed = false;
  softenShadows();

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  // Nothing that casts a shadow moves, so the map is rendered on demand only.
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(FOG);
  scene.fog = new THREE.FogExp2(FOG, 0.0021);

  const camera = new THREE.PerspectiveCamera(40, 1, 1, 1500);
  camera.position.set(150, 110, 210);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 8;
  controls.maxDistance = 330;
  controls.maxPolarAngle = Math.PI * 0.495;

  const sun = new THREE.DirectionalLight("#fff1dc", 3.6);
  const centre = new THREE.Vector3(18, 0, 22);
  sun.target.position.copy(centre);
  sun.position.copy(centre).addScaledVector(new THREE.Vector3(...SUN_DIR), 190);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.radius = 4.5;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.12;
  Object.assign(sun.shadow.camera, { near: 20, far: 380, left: -112, right: 112, top: 105, bottom: -105 });
  scene.add(sun, sun.target);

  /* ---------- Assets ---------- */
  const manager = new THREE.LoadingManager();
  const textures = createTextures(manager, renderer);
  let ready = false;
  manager.onLoad = () => {
    if (disposed) return;
    ready = true;
    onReady?.();
  };
  manager.onError = (url) => console.error(`Plant scene: could not load ${url}`);
  new HDRLoader(manager).load(
    HDRI,
    (hdr) => {
      if (disposed) return hdr.dispose();
      clampSun(hdr);
      hdr.mapping = THREE.EquirectangularReflectionMapping;
      hdr.needsUpdate = true;
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromEquirectangular(hdr).texture;
      scene.environmentIntensity = 0.85;
      scene.background = hdr;
      pmrem.dispose();
      return undefined;
    },
    undefined,
    // Keep the scene lit if the HDRI is missing.
    () => scene.add(new THREE.HemisphereLight("#dcecff", "#77736b", 2.2)),
  );

  /* ---------- Plant ---------- */
  const state = new PlantState();
  const shared = { uState: { value: state.texture }, uPhase: { value: 0 }, uFlowOn: { value: 1 } };
  const solid = createPlantMaterial(shared, false);
  const flowing = createPlantMaterial(shared, true);

  const equipmentRoot = new THREE.Group();
  const pipeRoot = new THREE.Group();
  const fittingRoot = new THREE.Group();
  const fixtureRoot = new THREE.Group();
  const roofRoot = new THREE.Group();
  buildEquipment(equipmentRoot, pipeRoot);
  const flowRules = buildPiping(pipeRoot, fittingRoot);
  buildFixtures(fixtureRoot);
  buildRoof(roofRoot);

  const equipmentMesh = batchGroup(equipmentRoot, state, solid, { pickable: true });
  const pipeMesh = batchGroup(pipeRoot, state, flowing, { pickable: true });
  const fittingMesh = batchGroup(fittingRoot, state, solid, { pickable: true });
  const fixtureMesh = batchGroup(fixtureRoot, state, solid);
  const roof = new THREE.Group();
  const roofSteel = batchGroup(roofRoot, state, solid);
  roofSteel.castShadow = false;
  roof.add(roofSteel, buildRoofDeck(textures));
  scene.add(equipmentMesh, pipeMesh, fittingMesh, fixtureMesh, roof);

  const { yard } = buildShell(scene, textures);
  const floor = new ReflectiveFloor(textures);
  scene.add(floor.mesh);

  const fx = { uTime: { value: 0 }, uTowers: { value: new THREE.Vector3() }, uViewHeight: { value: 1 } };
  const plume = createPlume(fx);
  const rain = createTowerRain(fx);
  const fans = createFans(state, solid);
  const labels = createLabels();
  scene.add(plume, rain, ...fans, labels.group);

  /* ---------- State from React ---------- */
  let statuses = new Map();
  const isRunning = (id) => (statuses.get(id) ?? STATUS.WORKING) === STATUS.WORKING;

  function isFlowing(id) {
    const rule = flowRules.get(id);
    if (!rule) return id.endsWith("-REF") && isRunning(id.slice(0, -4));
    return (rule.needs ?? []).every(isRunning)
      && (!rule.anyOf || rule.anyOf.some(isRunning))
      && (!rule.also || isRunning(rule.also))
      && Boolean(rule.needs || rule.anyOf);
  }

  // Lamps on a machine use its own status; parts inherit from the parent machine.
  const statusOf = (id) => statuses.get(id) ?? statuses.get(id.split("-")[0]);

  function setState({ statuses: next, selectedId, hoveredId, showFlow, flowStep }) {
    statuses = next;
    const targets = flowStep ? new Set(flowStep.targets) : null;
    state.update((id) => {
      let highlight = HIGHLIGHT.NONE;
      if (id === selectedId) highlight = HIGHLIGHT.SELECTED;
      else if (targets?.has(id)) highlight = HIGHLIGHT.FLOW;
      else if (id === hoveredId) highlight = HIGHLIGHT.HOVER;
      return {
        highlight,
        flowing: isFlowing(id),
        dimmed: Boolean(targets) && flowRules.has(id) && !targets.has(id),
        status: statusOf(id),
      };
    });
    shared.uFlowOn.value = showFlow || flowStep ? 1 : 0;
    fx.uTowers.value.fromArray(fans.map((fan) => (isRunning(fan.userData.id) ? 1 : 0)));
    labels.update((id) => statuses.get(id));
  }

  function setVisibility({ pipes, labels: showLabels }) {
    pipeMesh.visible = pipes;
    fittingMesh.visible = pipes;
    labels.group.visible = showLabels;
    renderer.shadowMap.needsUpdate = true;
  }

  /* ---------- Camera ---------- */
  let flight = null;
  function flyTo({ pos, target }) {
    flight = { pos: new THREE.Vector3(...pos), target: new THREE.Vector3(...target) };
  }
  controls.addEventListener("start", () => { flight = null; });

  let inset = 0;
  let insetTarget = 0;
  function applyInset() {
    const { clientWidth: w, clientHeight: h } = mount;
    camera.setViewOffset(w, h, -inset / 2, 0, w, h);
  }

  /* ---------- Resolution ---------- */
  const maxRatio = Math.min(window.devicePixelRatio, 1.5);
  let ratio = maxRatio;
  function resize() {
    const w = Math.max(1, mount.clientWidth);
    const h = Math.max(1, mount.clientHeight);
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h);
    camera.aspect = w / h;
    applyInset();
    const drawn = renderer.getDrawingBufferSize(new THREE.Vector2());
    floor.setSize(drawn.x / 2, drawn.y / 2);
    fx.uViewHeight.value = drawn.y;
  }
  const observer = new ResizeObserver(resize);
  observer.observe(mount);
  resize();

  // Trade resolution for smoothness on weak GPUs, one step at a time.
  const meter = { time: 0, frames: 0 };
  function adapt(dt) {
    meter.time += dt;
    meter.frames += 1;
    if (meter.time < 2) return;
    const fps = meter.frames / meter.time;
    meter.time = 0;
    meter.frames = 0;
    const next = fps < 32 ? Math.max(0.75, ratio - 0.15) : fps > 57 ? Math.min(maxRatio, ratio + 0.1) : ratio;
    if (Math.abs(next - ratio) > 0.01) {
      ratio = next;
      resize();
    }
  }

  /* ---------- Picking ---------- */
  const raycaster = new THREE.Raycaster();
  raycaster.firstHitOnly = true;
  const pointer = new THREE.Vector2();
  let hoverPending = false;
  let lastHover = null;
  let down = null;

  function pick() {
    raycaster.setFromCamera(pointer, camera);
    const targets = [equipmentMesh, pipeMesh, fittingMesh].filter((m) => m.visible);
    const [hit] = raycaster.intersectObjects(targets, false);
    return hit ? idFromHit(hit, state) : null;
  }
  function track(event) {
    const r = renderer.domElement.getBoundingClientRect();
    pointer.set(((event.clientX - r.left) / r.width) * 2 - 1, 1 - ((event.clientY - r.top) / r.height) * 2);
  }
  const onMove = (event) => {
    track(event);
    hoverPending = event.buttons === 0;
  };
  const onDown = (event) => { down = [event.clientX, event.clientY]; };
  const onUp = (event) => {
    // A drag that ends over a machine is an orbit, not a selection.
    if (down && event.button === 0 && Math.hypot(event.clientX - down[0], event.clientY - down[1]) < 5) {
      track(event);
      onSelect(pick());
    }
    down = null;
  };
  const onLeave = () => {
    hoverPending = false;
    if (lastHover) onHover(null);
    lastHover = null;
  };
  const canvas = renderer.domElement;
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointerleave", onLeave);

  /* ---------- Loop ---------- */
  const lastView = new THREE.Matrix4();
  let frame = 0;
  let last = performance.now();
  renderer.setAnimationLoop((now) => {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    frame += 1;

    fx.uTime.value = (fx.uTime.value + dt) % 3600;
    shared.uPhase.value = (shared.uPhase.value + dt * 0.55) % 1;
    fans.forEach((fan) => {
      const goal = isRunning(fan.userData.id) ? 7 : 0;
      fan.userData.speed += (goal - fan.userData.speed) * Math.min(1, dt * 0.8);
      fan.rotation.y += fan.userData.speed * dt;
    });

    if (flight) {
      const k = 1 - Math.exp(-dt * 3.2);
      camera.position.lerp(flight.pos, k);
      controls.target.lerp(flight.target, k);
      if (camera.position.distanceTo(flight.pos) < 0.05) flight = null;
    }
    if (Math.abs(insetTarget - inset) > 0.5) {
      inset += (insetTarget - inset) * Math.min(1, dt * 8);
      applyInset();
    }
    controls.update();
    camera.updateMatrixWorld();

    if (hoverPending) {
      hoverPending = false;
      const id = pick();
      if (id !== lastHover) {
        lastHover = id;
        onHover(id);
      }
    }

    // Above lamp height the steelwork would only block the view.
    const p = camera.position;
    roof.visible = p.y < 20 && p.x > HALL.x0 && p.x < HALL.x1 && p.z > HALL.z0 && p.z < HALL.z1;

    // Refresh the mirror every frame while moving, every third frame when still.
    const moved = !lastView.equals(camera.matrixWorldInverse);
    if (moved || frame % 3 === 0) {
      lastView.copy(camera.matrixWorldInverse);
      floor.render(renderer, scene, camera, [yard, labels.group, plume]);
    }
    if (labels.group.visible) labels.fit(camera);
    renderer.render(scene, camera);
    if (ready && !document.hidden) adapt(dt);
  });

  const api = {
    setState,
    setVisibility,
    flyTo,
    setLeftInset(value) { insetTarget = value; },
    dispose() {
      disposed = true;
      renderer.setAnimationLoop(null);
      observer.disconnect();
      controls.dispose();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      scene.traverse((o) => {
        o.geometry?.dispose();
        if (o.material) {
          Object.values(o.material).forEach((v) => v?.isTexture && v.dispose());
          o.material.dispose();
        }
      });
      scene.environment?.dispose();
      if (scene.background?.isTexture) scene.background.dispose();
      state.texture.dispose();
      floor.dispose();
      sun.shadow.dispose();
      renderer.dispose();
      canvas.remove();
      if (import.meta.env.DEV && window.__twin?.owner === api) delete window.__twin;
    },
  };

  if (import.meta.env.DEV) {
    window.__twin = {
      owner: api,
      setView: ([a, b, c, d, e, f]) => flyTo({ pos: [a, b, c], target: [d, e, f] }),
      info: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, ratio, ids: state.ids.length }),
      ids: () => state.ids.slice(1),
      flowing: () => state.ids.filter((id) => id && isFlowing(id)),
      project: (x, y, z) => new THREE.Vector3(x, y, z).project(camera).toArray(),
    };
  }
  return api;
}
