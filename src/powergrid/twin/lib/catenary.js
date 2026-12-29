import * as THREE from 'three'

// Parabolic approximation of a catenary sag curve - visually indistinguishable
// from a true catenary at the sag ratios used for transmission spans, and far
// cheaper than solving the cosh() relation per span.
export function catenaryPoints(start, end, sag, segments = 20) {
  const a = new THREE.Vector3(...start)
  const b = new THREE.Vector3(...end)
  const points = []
  for (let i = 0; i <= segments; i++) {
    const t = i / segments
    const p = new THREE.Vector3().lerpVectors(a, b, t)
    p.y -= sag * 4 * t * (1 - t)
    points.push(p)
  }
  return points
}

export function catenaryCurve(start, end, sag, segments = 20) {
  return new THREE.CatmullRomCurve3(catenaryPoints(start, end, sag, segments))
}
