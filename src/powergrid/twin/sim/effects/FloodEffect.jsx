import { useSimStore } from '../simStore'
import { DIST_PAD } from '../../layout'

export default function FloodEffect() {
  const flood = useSimStore((s) => s.effects.flood)
  if (!flood) return null

  const w = DIST_PAD.maxX - DIST_PAD.minX
  const d = DIST_PAD.maxZ - DIST_PAD.minZ
  const cx = (DIST_PAD.minX + DIST_PAD.maxX) / 2
  const cz = (DIST_PAD.minZ + DIST_PAD.maxZ) / 2
  const y = 0.12 + flood.level * 0.35

  return (
    <mesh position={[cx, y, cz]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[w, d]} />
      <meshPhysicalMaterial color={'#2f5f73'} transparent opacity={0.75} roughness={0.15} metalness={0} clearcoat={0.6} />
    </mesh>
  )
}
