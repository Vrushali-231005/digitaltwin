import * as THREE from 'three';
import { PIPE, plant } from '../../../data/fullPlantData';

const mat = (color, roughness = 0.45, metalness = 0.55) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

function addBox(scene, size, position, color, userData = {}) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(size[0], size[1], size[2]),
    mat(color)
  );
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData = userData;
  scene.add(mesh);
  return mesh;
}

function addCylinder(scene, radiusTop, radiusBottom, height, position, color, segments = 16, userData = {}) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments),
    mat(color)
  );
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData = userData;
  scene.add(mesh);
  return mesh;
}

function addPipe(scene, from, to, radius, color, userData = {}) {
  const start = new THREE.Vector3(...from);
  const end = new THREE.Vector3(...to);
  const dir = end.clone().sub(start);
  const len = dir.length();
  if (len < 0.001) return null;

  const geometry = new THREE.CylinderGeometry(radius, radius, len, 12);
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.35,
    metalness: 0.75,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(start.clone().add(end).multiplyScalar(0.5));
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData = userData;
  scene.add(mesh);
  return mesh;
}

function addPump(scene, position, color, userData) {
  const group = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.9, 16),
    mat(color, 0.5, 0.55)
  );
  body.rotation.z = Math.PI / 2;
  group.add(body);

  const volute = new THREE.Mesh(
    new THREE.SphereGeometry(0.34, 16, 16),
    mat('#334155', 0.7, 0.3)
  );
  volute.position.set(0.48, 0, 0);
  volute.scale.set(1.0, 0.8, 0.8);
  group.add(volute);

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.12, 0.55),
    mat('#0f172a', 0.9, 0.1)
  );
  base.position.set(0, -0.32, 0);
  group.add(base);

  group.position.set(...position);
  group.userData = userData;
  group.traverse((obj) => {
    obj.userData = userData;
    obj.castShadow = true;
    obj.receiveShadow = true;
  });

  scene.add(group);
  return group;
}

function addTower(scene, position, userData, isWorking) {
  const group = new THREE.Group();

  const basin = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 1.2, 4.2),
    mat('#0c4a6e', 0.75, 0.25)
  );
  basin.position.set(0, -0.8, 0);
  group.add(basin);

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 2.2, 3.8),
    mat(isWorking ? '#0891b2' : '#374151', 0.8, 0.1)
  );
  body.position.set(0, 0.8, 0);
  group.add(body);

  const fanRing = new THREE.Mesh(
    new THREE.CylinderGeometry(1.55, 1.65, 0.4, 24),
    mat('#082f49', 0.45, 0.45)
  );
  fanRing.position.set(0, 2.3, 0);
  group.add(fanRing);

  const fanHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.2, 16),
    mat('#111827')
  );
  fanHub.position.set(0, 2.4, 0);
  group.add(fanHub);

  group.position.set(...position);
  group.userData = userData;
  group.traverse((obj) => {
    obj.userData = userData;
    obj.castShadow = true;
    obj.receiveShadow = true;
  });

  scene.add(group);
  return group;
}

function addChiller(scene, position, userData, isWorking) {
  const group = new THREE.Group();

  const shell = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 1.7, 2.2),
    mat(isWorking ? '#0f4c5c' : '#374151', 0.45, 0.55)
  );
  shell.position.set(0, 0, 0);
  group.add(shell);

  const leftHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 1.85, 2.35),
    mat('#1e3a5f', 0.35, 0.7)
  );
  leftHead.position.set(-2.45, 0, 0);
  group.add(leftHead);

  const rightHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 1.85, 2.35),
    mat('#4c0519', 0.35, 0.7)
  );
  rightHead.position.set(2.45, 0, 0);
  group.add(rightHead);

  const panel = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.7, 0.08),
    mat('#0f172a', 0.9, 0.1)
  );
  panel.position.set(0, 0.5, -1.15);
  group.add(panel);

  group.position.set(...position);
  group.userData = userData;
  group.traverse((obj) => {
    obj.userData = userData;
    obj.castShadow = true;
    obj.receiveShadow = true;
  });

  scene.add(group);
  return group;
}

function addAHU(scene, position, userData) {
  const group = new THREE.Group();

  const housing = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 1.6, 1.8),
    mat('#475569', 0.75, 0.2)
  );
  group.add(housing);

  const coil = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 1.2, 1.3),
    mat('#38bdf8', 0.4, 0.4)
  );
  coil.position.set(-0.9, 0, 0);
  group.add(coil);

  group.position.set(...position);
  group.userData = userData;
  group.traverse((obj) => {
    obj.userData = userData;
    obj.castShadow = true;
    obj.receiveShadow = true;
  });

  scene.add(group);
  return group;
}

export function buildFullPlant(scene) {
  const interactables = [];
  const animatedFans = [];

  const slab = new THREE.Mesh(
    new THREE.BoxGeometry(70, 0.3, 60),
    new THREE.MeshStandardMaterial({ color: '#172033', roughness: 0.95 })
  );
  slab.position.set(0, -0.15, 4);
  slab.receiveShadow = true;
  scene.add(slab);

  const grid = new THREE.GridHelper(70, 70, '#1d4ed8', '#0f172a');
  grid.position.set(0, 0.01, 4);
  grid.material.opacity = 0.18;
  grid.material.transparent = true;
  scene.add(grid);

  plant.chillers.forEach((item) => {
    const group = addChiller(scene, item.position, { id: item.id, type: item.type, description: item.description }, item.status === 'Working');
    interactables.push(group);
  });

  plant.towers.forEach((item) => {
    const group = addTower(scene, item.position, { id: item.id, type: item.type, description: item.description }, item.status === 'Working');
    interactables.push(group);
    animatedFans.push(group);
  });

  plant.condenserPumps.forEach((item) => {
    const group = addPump(scene, item.position, '#1d4ed8', { id: item.id, type: item.type, description: 'Circulates condenser water between cooling towers and chillers.' });
    interactables.push(group);
  });

  plant.primaryPumps.forEach((item) => {
    const group = addPump(scene, item.position, '#7c3aed', { id: item.id, type: item.type, description: 'Maintains design evaporator flow through active chillers.' });
    interactables.push(group);
  });

  plant.secondaryPumps.forEach((item) => {
    const group = addPump(scene, item.position, '#0369a1', { id: item.id, type: item.type, description: 'Variable-flow distribution pumps serving building loads.' });
    interactables.push(group);
  });

  plant.loads.forEach((item) => {
    const group = addAHU(scene, item.position, { id: item.id, type: item.type, description: item.description });
    interactables.push(group);
  });

  addCylinder(scene, 0.8, 0.8, 3.5, plant.ancillaries.expansionTank.position, '#94a3b8', 20, {
    id: plant.ancillaries.expansionTank.id,
    type: 'ExpansionTank',
    description: plant.ancillaries.expansionTank.description,
  });

  addCylinder(scene, 0.35, 0.35, 1.5, plant.ancillaries.airSeparator.position, '#64748b', 16, {
    id: plant.ancillaries.airSeparator.id,
    type: 'AirSeparator',
    description: plant.ancillaries.airSeparator.description,
  });

  const CHWS_HEADER_Y = 0.8;
  const CHWR_HEADER_Y = 0.2;
  const CWS_HEADER_Y = 1.4;
  const CWR_HEADER_Y = 1.0;

  addPipe(scene, [-16, CHWS_HEADER_Y, 10], [16, CHWS_HEADER_Y, 10], 0.22, PIPE.CHWS, { system: 'CHWS Header' });
  addPipe(scene, [-16, CHWR_HEADER_Y, 10], [16, CHWR_HEADER_Y, 10], 0.22, PIPE.CHWR, { system: 'CHWR Header' });

  addPipe(scene, [-16, CWS_HEADER_Y, -8], [16, CWS_HEADER_Y, -8], 0.22, PIPE.CWS, { system: 'CWS Header' });
  addPipe(scene, [-16, CWR_HEADER_Y, -10], [16, CWR_HEADER_Y, -10], 0.22, PIPE.CWR, { system: 'CWR Header' });

  addPipe(scene, plant.ancillaries.decoupler.from, plant.ancillaries.decoupler.to, 0.16, PIPE.BYPASS, {
    id: plant.ancillaries.decoupler.id,
    type: 'Decoupler',
    description: plant.ancillaries.decoupler.description,
  });

  plant.primaryPumps.forEach((pump, index) => {
    const x = pump.position[0];
    addPipe(scene, [x, 0.5, 10], [x, 0.5, 5.5], 0.12, PIPE.CHWR);
    addPipe(scene, [x, 0.5, 4.5], [x, 0.5, 1.6], 0.12, PIPE.CHWR);
    addPipe(scene, [x, 0.9, 1.0], [x + 2.2, 0.9, 1.0], 0.12, PIPE.CHWS);
  });

  plant.secondaryPumps.forEach((pump) => {
    const x = pump.position[0];
    addPipe(scene, [x, 0.8, 10], [x, 0.8, 12.5], 0.12, PIPE.CHWS);
    addPipe(scene, [x, 0.2, 12.5], [x, 0.2, 10], 0.12, PIPE.CHWR);
  });

  plant.loads.forEach((load) => {
    const x = load.position[0];
    addPipe(scene, [x, 0.8, 13.2], [x, 0.8, 21], 0.09, PIPE.CHWS);
    addPipe(scene, [x, 0.2, 21], [x, 0.2, 13.2], 0.09, PIPE.CHWR);
  });

  plant.chillers.forEach((ch) => {
    addPipe(scene, [ch.position[0] - 2.4, 0.4, 1.2], [ch.position[0] - 2.4, 0.2, 10], 0.1, PIPE.CHWR);
    addPipe(scene, [ch.position[0] + 2.4, 0.8, 1.2], [ch.position[0] + 2.4, 0.8, 10], 0.1, PIPE.CHWS);

    addPipe(scene, [ch.position[0] - 2.4, 1.4, -1.2], [ch.position[0] - 2.4, 1.4, -10], 0.1, PIPE.CWS);
    addPipe(scene, [ch.position[0] + 2.4, 1.4, -1.2], [ch.position[0] + 2.4, 1.0, -8], 0.1, PIPE.CWR);
  });

  plant.condenserPumps.forEach((pump) => {
    const x = pump.position[0];
    addPipe(scene, [x, 1.0, -10], [x, 0.5, -6.5], 0.12, PIPE.CWR);
    addPipe(scene, [x, 0.5, -5.5], [x, 1.4, -8], 0.12, PIPE.CWS);
  });

  plant.towers.forEach((tower) => {
    addPipe(scene, [tower.position[0], 8.2, -10.4], [tower.position[0], 1.0, -8], 0.12, PIPE.CWR);
    addPipe(scene, [tower.position[0], 8.2, -13.6], [tower.position[0], 1.4, -10], 0.12, PIPE.CWS);
  });

  return { interactables, animatedFans };
}