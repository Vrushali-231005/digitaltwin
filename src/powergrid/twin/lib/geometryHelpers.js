import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const UP = new THREE.Vector3(0, 0, 1)

// A thin box spanning two points in space - the basic "steel member" primitive
// used to build lattice towers, cross-arms and bracing out of straight struts.
export function strut(a, b, thickness = 0.08) {
  const start = a instanceof THREE.Vector3 ? a : new THREE.Vector3(...a)
  const end = b instanceof THREE.Vector3 ? b : new THREE.Vector3(...b)
  const dir = new THREE.Vector3().subVectors(end, start)
  const length = dir.length()
  if (length < 1e-6) return new THREE.BufferGeometry()
  const geo = new THREE.BoxGeometry(thickness, thickness, length)
  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5)
  const quat = new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize())
  geo.applyMatrix4(new THREE.Matrix4().compose(mid, quat, new THREE.Vector3(1, 1, 1)))
  return geo
}

export function merge(geometries) {
  const valid = geometries.filter((g) => g && g.attributes.position.count > 0)
  if (valid.length === 0) return new THREE.BufferGeometry()
  const merged = mergeGeometries(valid, false)
  merged.computeBoundingSphere()
  return merged
}
