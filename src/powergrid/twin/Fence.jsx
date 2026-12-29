import { useMemo } from 'react'
import * as THREE from 'three'
import { strut, merge } from './lib/geometryHelpers'
import { COLORS } from './materials'

const FENCE_HEIGHT = 2.4
const POST_SPACING = 3.6
const GATE_HALF = 4

// Solid black/white canvas pattern -> used as a grayscale alphaMap so the
// fence panel reads as a see-through chain-link diamond mesh with no
// downloaded texture needed.
function createChainLinkTexture(size = 256) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, size, size)
  ctx.strokeStyle = '#e7e9ea'
  ctx.lineWidth = size * 0.05
  const step = size / 4
  for (let i = -4; i <= 8; i++) {
    ctx.beginPath()
    ctx.moveTo(i * step, 0)
    ctx.lineTo(i * step + size, size)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(i * step, size)
    ctx.lineTo(i * step + size, 0)
    ctx.stroke()
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  return tex
}

function run(axis, fixed, from, to) {
  const length = Math.abs(to - from)
  if (length < 0.01) return { posts: [], panels: [] }
  const segCount = Math.max(1, Math.round(length / POST_SPACING))
  const segLen = length / segCount
  const dirSign = Math.sign(to - from) || 1
  const posts = []
  for (let i = 0; i <= segCount; i++) {
    const c = from + dirSign * segLen * i
    posts.push(axis === 'x' ? [c, fixed] : [fixed, c])
  }
  const panels = []
  for (let i = 0; i < segCount; i++) {
    const c0 = from + dirSign * segLen * i
    const c1 = from + dirSign * segLen * (i + 1)
    const mid = (c0 + c1) / 2
    panels.push({ pos: axis === 'x' ? [mid, fixed] : [fixed, mid], length: segLen, axis })
  }
  return { posts, panels }
}

// bounds: {minX,maxX,minZ,maxZ}. gate (optional): {wall:'north'|'south'|'east'|'west', at}
export default function Fence({ bounds, gate = null }) {
  const alphaMap = useMemo(() => createChainLinkTexture(), [])

  const gateInfo = useMemo(() => {
    if (!gate) return null
    if (gate.wall === 'north' || gate.wall === 'south') {
      const fixed = gate.wall === 'north' ? bounds.minZ : bounds.maxZ
      return { axis: 'x', fixed, at: gate.at }
    }
    const fixed = gate.wall === 'west' ? bounds.minX : bounds.maxX
    return { axis: 'z', fixed, at: gate.at }
  }, [gate, bounds])

  const runs = useMemo(() => {
    const list = []
    const walls = [
      { axis: 'x', fixed: bounds.minZ, from: bounds.minX, to: bounds.maxX },
      { axis: 'x', fixed: bounds.maxZ, from: bounds.minX, to: bounds.maxX },
      { axis: 'z', fixed: bounds.minX, from: bounds.minZ, to: bounds.maxZ },
      { axis: 'z', fixed: bounds.maxX, from: bounds.minZ, to: bounds.maxZ },
    ]
    for (const w of walls) {
      if (gateInfo && gateInfo.axis === w.axis && gateInfo.fixed === w.fixed) {
        list.push(run(w.axis, w.fixed, w.from, gateInfo.at - GATE_HALF))
        list.push(run(w.axis, w.fixed, gateInfo.at + GATE_HALF, w.to))
      } else {
        list.push(run(w.axis, w.fixed, w.from, w.to))
      }
    }
    return list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bounds, gateInfo])

  const posts = useMemo(() => {
    const seen = new Set()
    const list = []
    for (const r of runs) {
      for (const p of r.posts) {
        const key = `${p[0].toFixed(2)}_${p[1].toFixed(2)}`
        if (seen.has(key)) continue
        seen.add(key)
        list.push(p)
      }
    }
    return list
  }, [runs])

  const postGeo = useMemo(() => new THREE.CylinderGeometry(0.055, 0.06, FENCE_HEIGHT + 0.15, 8), [])

  const railGeo = useMemo(() => {
    const parts = []
    for (const r of runs) {
      for (const panel of r.panels) {
        const [cx, cz] = panel.pos
        const a = panel.axis === 'x' ? [cx - panel.length / 2, FENCE_HEIGHT, cz] : [cx, FENCE_HEIGHT, cz - panel.length / 2]
        const b = panel.axis === 'x' ? [cx + panel.length / 2, FENCE_HEIGHT, cz] : [cx, FENCE_HEIGHT, cz + panel.length / 2]
        parts.push(strut(a, b, 0.045))
      }
    }
    return merge(parts)
  }, [runs])

  const gateGeo = useMemo(() => {
    if (!gateInfo) return null
    const parts = []
    const gy0 = 0.1
    const gy1 = FENCE_HEIGHT
    for (const side of [-1, 1]) {
      const c0 = gateInfo.at + side * 0.15
      const c1 = gateInfo.at + side * (GATE_HALF - 0.15)
      const mk = (c, y) => (gateInfo.axis === 'x' ? [c, y, gateInfo.fixed] : [gateInfo.fixed, y, c])
      parts.push(strut(mk(c0, gy0), mk(c0, gy1), 0.05))
      parts.push(strut(mk(c1, gy0), mk(c1, gy1), 0.05))
      parts.push(strut(mk(c0, gy0), mk(c1, gy0), 0.05))
      parts.push(strut(mk(c0, gy1), mk(c1, gy1), 0.05))
      parts.push(strut(mk(c0, gy0), mk(c1, gy1), 0.035))
      parts.push(strut(mk(c0, gy1), mk(c1, gy0), 0.035))
    }
    return merge(parts)
  }, [gateInfo])

  return (
    <group>
      {posts.map((p, i) => (
        <mesh key={i} position={[p[0], FENCE_HEIGHT / 2 + 0.05, p[1]]} geometry={postGeo} castShadow receiveShadow>
          <meshStandardMaterial color={COLORS.galvanized} roughness={0.6} metalness={0.8} />
        </mesh>
      ))}

      <mesh geometry={railGeo} castShadow>
        <meshStandardMaterial color={COLORS.galvanized} roughness={0.6} metalness={0.8} />
      </mesh>

      {gateGeo && (
        <mesh geometry={gateGeo} castShadow>
          <meshStandardMaterial color={COLORS.steelDark} roughness={0.55} metalness={0.75} />
        </mesh>
      )}

      {runs.map((r, ri) =>
        r.panels.map((panel, pi) => (
          <mesh
            key={`${ri}-${pi}`}
            position={[panel.pos[0], FENCE_HEIGHT / 2, panel.pos[1]]}
            rotation={[0, panel.axis === 'x' ? 0 : Math.PI / 2, 0]}
            castShadow
          >
            <planeGeometry args={[panel.length, FENCE_HEIGHT]} />
            <meshStandardMaterial
              color={'#c7cdd1'}
              alphaMap={alphaMap}
              transparent
              side={THREE.DoubleSide}
              roughness={0.5}
              metalness={0.4}
            />
          </mesh>
        )),
      )}

      {gateInfo &&
        [-1, 1].map((side) => {
          const c = gateInfo.at + side * GATE_HALF * 0.5
          const pos = gateInfo.axis === 'x' ? [c, FENCE_HEIGHT / 2, gateInfo.fixed] : [gateInfo.fixed, FENCE_HEIGHT / 2, c]
          return (
            <mesh key={side} position={pos} rotation={[0, gateInfo.axis === 'x' ? 0 : Math.PI / 2, 0]}>
              <planeGeometry args={[GATE_HALF - 0.1, FENCE_HEIGHT - 0.1]} />
              <meshStandardMaterial
                color={'#c7cdd1'}
                alphaMap={alphaMap}
                transparent
                side={THREE.DoubleSide}
                roughness={0.5}
                metalness={0.4}
              />
            </mesh>
          )
        })}
    </group>
  )
}
