import { useMemo, useRef, useLayoutEffect } from 'react'
import * as THREE from 'three'
import { merge } from './lib/geometryHelpers'
import { usePbr } from './materials'
import { mulberry32 } from './lib/random'
import { FENCE, GEN_FENCE, DIST_FENCE, LINE_TOWER_Z, LINE_X, GATE, ROAD_START, WORLD_SIZE } from './layout'

function pineFoliageGeometry() {
  const levels = [
    { y: 2.2, r: 1.7, h: 2.2 },
    { y: 3.6, r: 1.35, h: 2.0 },
    { y: 4.9, r: 1.0, h: 1.7 },
    { y: 6.0, r: 0.6, h: 1.3 },
  ]
  return merge(
    levels.map((lvl) => {
      const cone = new THREE.ConeGeometry(lvl.r, lvl.h, 8)
      cone.translate(0, lvl.y, 0)
      return cone
    }),
  )
}

function broadleafFoliageGeometry() {
  const blobs = [
    [0, 4.2, 0, 1.7],
    [0.9, 3.6, 0.5, 1.25],
    [-0.8, 3.7, -0.6, 1.3],
    [0.3, 5.0, -0.7, 1.1],
    [-0.6, 4.6, 0.8, 1.15],
  ]
  return merge(
    blobs.map(([x, y, z, r]) => {
      const geo = new THREE.IcosahedronGeometry(r, 1)
      geo.translate(x, y, z)
      return geo
    }),
  )
}

function pineTrunkGeometry() {
  const geo = new THREE.CylinderGeometry(0.14, 0.24, 2.4, 7)
  geo.translate(0, 1.2, 0)
  return geo
}

function broadleafTrunkGeometry() {
  const geo = new THREE.CylinderGeometry(0.16, 0.3, 3.4, 7)
  geo.translate(0, 1.7, 0)
  return geo
}

const LINE_MIN_Z = Math.min(...LINE_TOWER_Z) - 30

function inRect(x, z, r, margin) {
  return x > r.minX - margin && x < r.maxX + margin && z > r.minZ - margin && z < r.maxZ + margin
}

function inExclusion(x, z) {
  if (inRect(x, z, FENCE, 12)) return true
  if (inRect(x, z, GEN_FENCE, 10)) return true
  if (inRect(x, z, DIST_FENCE, 10)) return true
  if (z > GATE.z - 7 && z < GATE.z + 7 && x > -6 && x < ROAD_START.x + 5) return true
  if (z > 88 && z < 102 && x > GEN_FENCE.minX - 5 && x < DIST_FENCE.maxX + 5) return true
  if (z < FENCE.minZ && z > LINE_MIN_Z && Math.abs(x - LINE_X) < 15) return true
  return false
}

function InstancedGroup({ trunkGeo, foliageGeo, items, trunkTex, foliageColor }) {
  const trunkRef = useRef(null)
  const foliageRef = useRef(null)
  const count = items.length

  useLayoutEffect(() => {
    if (!trunkRef.current || !foliageRef.current) return
    const m = new THREE.Matrix4()
    const color = new THREE.Color()
    items.forEach((it, i) => {
      m.compose(
        new THREE.Vector3(it.x, 0, it.z),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0, it.ry, 0)),
        new THREE.Vector3(it.s, it.s, it.s),
      )
      trunkRef.current.setMatrixAt(i, m)
      foliageRef.current.setMatrixAt(i, m)
      color.set(foliageColor).offsetHSL(0, 0, (it.s - 1.05) * 0.12)
      foliageRef.current.setColorAt(i, color)
    })
    trunkRef.current.instanceMatrix.needsUpdate = true
    foliageRef.current.instanceMatrix.needsUpdate = true
    if (foliageRef.current.instanceColor) foliageRef.current.instanceColor.needsUpdate = true
  }, [items, foliageColor])

  if (count === 0) return null

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[trunkGeo, undefined, count]} castShadow receiveShadow>
        <meshStandardMaterial {...trunkTex} color={'#9c7a55'} roughness={0.95} />
      </instancedMesh>
      <instancedMesh ref={foliageRef} args={[foliageGeo, undefined, count]} castShadow receiveShadow>
        <meshStandardMaterial color={foliageColor} roughness={0.85} />
      </instancedMesh>
    </group>
  )
}

export default function Trees({ pineCount = 220, leafCount = 340, seed = 42 }) {
  const bark = usePbr('bark_brown_01', { repeat: [1, 3] })

  const pineFoliage = useMemo(() => pineFoliageGeometry(), [])
  const leafFoliage = useMemo(() => broadleafFoliageGeometry(), [])
  const pineTrunk = useMemo(() => pineTrunkGeometry(), [])
  const leafTrunk = useMemo(() => broadleafTrunkGeometry(), [])

  const { pines, leaves } = useMemo(() => {
    const rand = mulberry32(seed)
    const half = WORLD_SIZE / 2 - 20

    function place(count) {
      const out = []
      let attempts = 0
      while (out.length < count && attempts < count * 40) {
        attempts++
        const x = (rand() * 2 - 1) * half
        const z = (rand() * 2 - 1) * half
        if (inExclusion(x, z)) continue
        out.push({ x, z, ry: rand() * Math.PI * 2, s: 0.75 + rand() * 0.7 })
      }
      return out
    }

    return { pines: place(pineCount), leaves: place(leafCount) }
  }, [pineCount, leafCount, seed])

  return (
    <group>
      <InstancedGroup trunkGeo={pineTrunk} foliageGeo={pineFoliage} items={pines} trunkTex={bark} foliageColor={'#2f4a30'} />
      <InstancedGroup trunkGeo={leafTrunk} foliageGeo={leafFoliage} items={leaves} trunkTex={bark} foliageColor={'#436b37'} />
    </group>
  )
}
