import * as THREE from 'three'

let fireTex = null
let smokeTex = null
let rainTex = null

function radialCanvas(stops) {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  for (const [stop, color] of stops) grad.addColorStop(stop, color)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  return tex
}

export function getFireTexture() {
  if (!fireTex) {
    fireTex = radialCanvas([
      [0, 'rgba(255,244,200,1)'],
      [0.35, 'rgba(255,170,60,0.95)'],
      [0.7, 'rgba(255,80,20,0.55)'],
      [1, 'rgba(255,60,10,0)'],
    ])
  }
  return fireTex
}

export function getSmokeTexture() {
  if (!smokeTex) {
    smokeTex = radialCanvas([
      [0, 'rgba(180,180,180,0.55)'],
      [0.5, 'rgba(120,120,120,0.35)'],
      [1, 'rgba(90,90,90,0)'],
    ])
  }
  return smokeTex
}

export function getRainTexture() {
  if (!rainTex) {
    const canvas = document.createElement('canvas')
    canvas.width = 8
    canvas.height = 64
    const ctx = canvas.getContext('2d')
    const grad = ctx.createLinearGradient(0, 0, 0, 64)
    grad.addColorStop(0, 'rgba(200,220,255,0)')
    grad.addColorStop(0.5, 'rgba(200,220,255,0.7)')
    grad.addColorStop(1, 'rgba(200,220,255,0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 8, 64)
    rainTex = new THREE.CanvasTexture(canvas)
  }
  return rainTex
}
