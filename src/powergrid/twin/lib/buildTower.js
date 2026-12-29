import { strut, merge } from './geometryHelpers'
import { TOWER, halfWidthAt } from './towerLayout'

function corner(y, w, sx, sz) {
  return [sx * w, y, sz * w]
}

function crossArmTruss(parts, { y, len, memberT }) {
  const baseY = y - 2.3
  const bw = halfWidthAt(baseY)
  const chordT = memberT * 1.3
  const braceT = memberT * 0.65
  const dir = Math.sign(len) || 1
  const tip = [len, y, 0]
  parts.push(strut([0, y, 0], tip, chordT))
  parts.push(strut([dir * bw, baseY, bw], tip, braceT))
  parts.push(strut([dir * bw, baseY, -bw], tip, braceT))
  parts.push(strut([dir * bw, baseY, bw], [dir * bw, baseY, -bw], braceT))
}

export function buildTowerGeometry(t = TOWER) {
  const parts = []
  const panelH = t.peakHeight / t.panels

  for (let i = 0; i < t.panels; i++) {
    const y0 = i * panelH
    const y1 = (i + 1) * panelH
    const w0 = halfWidthAt(y0, t)
    const w1 = halfWidthAt(y1, t)
    const signs = [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ]

    // legs
    for (const [sx, sz] of signs) {
      parts.push(strut(corner(y0, w0, sx, sz), corner(y1, w1, sx, sz), t.memberT))
    }

    // horizontal ring at panel top
    const ringT = t.memberT * 0.75
    parts.push(strut(corner(y1, w1, 1, 1), corner(y1, w1, 1, -1), ringT))
    parts.push(strut(corner(y1, w1, 1, -1), corner(y1, w1, -1, -1), ringT))
    parts.push(strut(corner(y1, w1, -1, -1), corner(y1, w1, -1, 1), ringT))
    parts.push(strut(corner(y1, w1, -1, 1), corner(y1, w1, 1, 1), ringT))

    // X bracing on all four faces
    const braceT = t.memberT * 0.6
    // +X / -X faces (z varies)
    parts.push(strut(corner(y0, w0, 1, -1), corner(y1, w1, 1, 1), braceT))
    parts.push(strut(corner(y0, w0, 1, 1), corner(y1, w1, 1, -1), braceT))
    parts.push(strut(corner(y0, w0, -1, -1), corner(y1, w1, -1, 1), braceT))
    parts.push(strut(corner(y0, w0, -1, 1), corner(y1, w1, -1, -1), braceT))
    // +Z / -Z faces (x varies)
    parts.push(strut(corner(y0, w0, -1, 1), corner(y1, w1, 1, 1), braceT))
    parts.push(strut(corner(y0, w0, 1, 1), corner(y1, w1, -1, 1), braceT))
    parts.push(strut(corner(y0, w0, -1, -1), corner(y1, w1, 1, -1), braceT))
    parts.push(strut(corner(y0, w0, 1, -1), corner(y1, w1, -1, -1), braceT))
  }

  crossArmTruss(parts, { y: t.armY, len: -t.armLen, memberT: t.memberT })
  crossArmTruss(parts, { y: t.armY, len: t.armLen, memberT: t.memberT })
  crossArmTruss(parts, { y: t.armY2, len: t.armLen2, memberT: t.memberT })

  return merge(parts)
}
