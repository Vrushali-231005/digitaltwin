import * as THREE from 'three'

// Traces the classic ribbed silhouette of a ceramic insulator column (a
// stack of discoid "sheds") as a 2D radius/height profile, revolved with
// LatheGeometry into a single-draw-call mesh instead of stacking many discs.
export function insulatorProfile({ height = 1.6, sheds = 9, coreR = 0.045, shedR = 0.11, shedT = 0.02 }) {
  const pts = []
  const step = height / sheds
  pts.push(new THREE.Vector2(0.001, 0))
  for (let i = 0; i < sheds; i++) {
    const y0 = i * step
    pts.push(new THREE.Vector2(coreR, y0 + step * 0.05))
    pts.push(new THREE.Vector2(shedR, y0 + step * 0.4))
    pts.push(new THREE.Vector2(shedR - 0.014, y0 + step * 0.4 + shedT))
    pts.push(new THREE.Vector2(coreR, y0 + step * 0.8))
  }
  pts.push(new THREE.Vector2(coreR, height))
  pts.push(new THREE.Vector2(0.001, height))
  return pts
}

export function insulatorGeometry(opts) {
  return new THREE.LatheGeometry(insulatorProfile(opts), 14)
}
