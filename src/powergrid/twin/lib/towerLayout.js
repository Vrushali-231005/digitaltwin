// Shared geometry/config for lattice transmission towers so the tower mesh
// builder and the (sibling) conductor router agree on exactly where each
// phase attaches, without needing refs or scene lookups.
export const TOWER = {
  baseHalf: 3.4,
  topHalf: 0.42,
  bodyHeight: 21,
  peakHeight: 26,
  panels: 11,
  armY: 18.2,
  armLen: 4.3,
  armY2: 22.6,
  armLen2: 1.9,
  memberT: 0.1,
}

export function halfWidthAt(y, t = TOWER) {
  if (y <= t.bodyHeight) {
    const f = y / t.bodyHeight
    return t.baseHalf + (t.topHalf - t.baseHalf) * f
  }
  const f = (y - t.bodyHeight) / (t.peakHeight - t.bodyHeight)
  return t.topHalf + (0.12 - t.topHalf) * f
}

export function localAttachPoints(t = TOWER) {
  return {
    phaseA: [-t.armLen, t.armY, 0],
    phaseC: [t.armLen, t.armY, 0],
    phaseB: [t.armLen2, t.armY2, 0],
    shield: [0, t.peakHeight, 0],
  }
}

export function worldPoint(local, position, rotationY = 0) {
  const [x, y, z] = local
  const cos = Math.cos(rotationY)
  const sin = Math.sin(rotationY)
  return [position[0] + x * cos - z * sin, position[1] + y, position[2] + x * sin + z * cos]
}
