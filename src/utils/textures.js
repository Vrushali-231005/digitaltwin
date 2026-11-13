import * as THREE from 'three';

function canvas(size = 512) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  return { c, ctx: c.getContext('2d') };
}

function makeTexture(c, repeat = [1, 1]) {
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(...repeat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// --- Concrete floor with expansion joints + faint stains ---
export function concreteFloorTexture(repeat = [24, 16]) {
  const { c, ctx } = canvas(512);
  ctx.fillStyle = '#8a8d92';
  ctx.fillRect(0, 0, 512, 512);
  // noise speckle
  for (let i = 0; i < 6000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const shade = 120 + Math.random() * 60;
    ctx.fillStyle = `rgba(${shade},${shade},${shade + 4},${Math.random() * 0.25})`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }
  // stains
  for (let i = 0; i < 10; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 20 + Math.random() * 50;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(40,40,40,0.15)');
    grad.addColorStop(1, 'rgba(40,40,40,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // joint lines grid
  ctx.strokeStyle = 'rgba(60,60,60,0.6)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }
  return makeTexture(c, repeat);
}

// --- Floor paint markings (yellow lane lines) as a separate overlay plane ---
export function floorMarkingsTexture(width = 2048, height = 2048) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = '#f5c518';
  ctx.lineWidth = 6;

  const aisleXs = [-20, -12, -4, 4, 12];
  const scaleX = width / 60; // world 60 wide mapped
  const scaleY = height / 40; // world 40 deep
  const toPx = (wx, wz) => [(wx + 30) * scaleX, (wz + 20) * scaleY];

  aisleXs.forEach((ax) => {
    const [x1, z1] = toPx(ax - 1.6, -16);
    const [x2, z2] = toPx(ax - 1.6, 16);
    ctx.beginPath();
    ctx.moveTo(x1, z1);
    ctx.lineTo(x2, z2);
    ctx.stroke();
    const [x3, z3] = toPx(ax + 1.6, -16);
    const [x4, z4] = toPx(ax + 1.6, 16);
    ctx.beginPath();
    ctx.moveTo(x3, z3);
    ctx.lineTo(x4, z4);
    ctx.stroke();
  });

  // pedestrian crossing near dock
  ctx.fillStyle = '#f5c518';
  const [cx, cz] = toPx(14, -14);
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(cx, cz + i * 30, 60, 14);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// --- Cardboard box texture with tape + printed label ---
export function cardboardTexture(seed = 0) {
  const { c, ctx } = canvas(256);
  const hue = 28 + (seed % 4) * 2;
  ctx.fillStyle = `hsl(${hue}, 38%, ${52 + (seed % 3) * 3}%)`;
  ctx.fillRect(0, 0, 256, 256);
  // fiber noise
  for (let i = 0; i < 1200; i++) {
    ctx.fillStyle = `rgba(90,60,30,${Math.random() * 0.08})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  // horizontal corrugation shading
  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle = `rgba(0,0,0,${y % 8 === 0 ? 0.05 : 0.02})`;
    ctx.fillRect(0, y, 256, 1);
  }
  // tape strip
  ctx.fillStyle = 'rgba(210,200,180,0.55)';
  ctx.fillRect(0, 118, 256, 20);
  // label box
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(20, 150, 100, 50);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.strokeRect(20, 150, 100, 50);
  ctx.fillStyle = '#222';
  ctx.font = 'bold 11px monospace';
  ctx.fillText('CAMEX', 28, 168);
  ctx.font = '9px monospace';
  ctx.fillText(`SKU-${1000 + seed * 37}`, 28, 182);
  // barcode
  for (let i = 0; i < 18; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? '#111' : 'transparent';
    ctx.fillRect(28 + i * 5, 190, 3, 8);
  }
  return makeTexture(c, [1, 1]);
}

// --- Brushed / painted metal for rack uprights & vehicles ---
export function metalTexture(colorHex = '#c94b2b', repeat = [1, 4]) {
  const { c, ctx } = canvas(128);
  ctx.fillStyle = colorHex;
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 800; i++) {
    ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.08})`;
    ctx.fillRect(Math.random() * 128, Math.random() * 128, 1, 6);
  }
  for (let i = 0; i < 30; i++) {
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.06})`;
    ctx.fillRect(0, Math.random() * 128, 128, 1);
  }
  return makeTexture(c, repeat);
}

// --- Corrugated shipping container skin ---
export function containerTexture(colorHex = '#1e5f8a') {
  const { c, ctx } = canvas(256);
  ctx.fillStyle = colorHex;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 3;
  for (let x = 0; x < 256; x += 14) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  // rust streaks
  for (let i = 0; i < 8; i++) {
    const x = Math.random() * 256;
    const grad = ctx.createLinearGradient(x, 0, x, 256);
    grad.addColorStop(0, 'rgba(120,60,20,0.25)');
    grad.addColorStop(0.3, 'rgba(120,60,20,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - 4, 0, 8, 256);
  }
  return makeTexture(c, [2, 1]);
}

// --- Asphalt yard texture ---
export function asphaltTexture(repeat = [16, 16]) {
  const { c, ctx } = canvas(256);
  ctx.fillStyle = '#3a3d42';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4000; i++) {
    const shade = 40 + Math.random() * 40;
    ctx.fillStyle = `rgba(${shade},${shade},${shade + 3},${Math.random() * 0.3})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1.2, 1.2);
  }
  return makeTexture(c, repeat);
}

// --- Grass / earth ground cover for the surrounding site ---
export function grassTexture(repeat = [80, 80]) {
  const { c, ctx } = canvas(256);
  ctx.fillStyle = '#5c7a4a';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3000; i++) {
    const shade = Math.random();
    const g = Math.floor(90 + shade * 60);
    ctx.fillStyle = `rgba(${g - 40},${g},${g - 55},${0.25 + Math.random() * 0.3})`;
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.fillRect(x, y, 2, 3);
  }
  for (let i = 0; i < 200; i++) {
    ctx.fillStyle = `rgba(70,55,35,${Math.random() * 0.15})`;
    ctx.beginPath();
    ctx.arc(Math.random() * 256, Math.random() * 256, 6 + Math.random() * 10, 0, Math.PI * 2);
    ctx.fill();
  }
  return makeTexture(c, repeat);
}

// --- City building facade: concrete base + window grid ---
export function buildingFacadeTexture(hue = 210) {
  const { c, ctx } = canvas(256);
  ctx.fillStyle = `hsl(${hue}, 12%, 42%)`;
  ctx.fillRect(0, 0, 256, 256);
  const cols = 6;
  const rows = 10;
  const cellW = 256 / cols;
  const cellH = 256 / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const lit = Math.random() > 0.55;
      ctx.fillStyle = lit ? 'rgba(255,224,150,0.9)' : 'rgba(20,26,34,0.75)';
      ctx.fillRect(
        col * cellW + cellW * 0.18,
        r * cellH + cellH * 0.22,
        cellW * 0.64,
        cellH * 0.56
      );
    }
  }
  return makeTexture(c, [1, 1]);
}

// --- Emergency exit sign: white running figure + arrow on green ground ---
export function emergencyExitSignTexture() {
  const { c, ctx } = canvas(256);
  ctx.fillStyle = '#0d9b4a';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 250, 250);

  ctx.fillStyle = '#ffffff';
  ctx.save();
  ctx.translate(90, 128);
  ctx.beginPath();
  ctx.arc(0, -46, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-6, -30);
  ctx.lineTo(10, -30);
  ctx.lineTo(16, 10);
  ctx.lineTo(-2, 10);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-6, -26);
  ctx.lineTo(-30, -10);
  ctx.lineTo(-24, -2);
  ctx.lineTo(2, -18);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(10, -26);
  ctx.lineTo(34, -34);
  ctx.lineTo(30, -44);
  ctx.lineTo(4, -32);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-2, 8);
  ctx.lineTo(-28, 34);
  ctx.lineTo(-16, 44);
  ctx.lineTo(8, 16);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(12, 8);
  ctx.lineTo(30, 20);
  ctx.lineTo(24, 32);
  ctx.lineTo(4, 18);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(150, 128);
  ctx.lineTo(212, 128);
  ctx.lineTo(212, 108);
  ctx.lineTo(248, 138);
  ctx.lineTo(212, 168);
  ctx.lineTo(212, 148);
  ctx.lineTo(150, 148);
  ctx.closePath();
  ctx.fill();

  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('EMERGENCY EXIT', 128, 226);
  return makeTexture(c, [1, 1]);
}

// --- Chain-link fence panel (alpha-tested) ---
export function fenceTexture(repeat = [10, 1]) {
  const { c, ctx } = canvas(128);
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(150,158,168,0.9)';
  ctx.lineWidth = 2;
  const step = 16;
  for (let x = -128; x < 256; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 128, 128);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, 128);
    ctx.lineTo(x + 128, 0);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(...repeat);
  return tex;
}
