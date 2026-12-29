import { useMemo } from 'react'
import { strut, merge } from '../lib/geometryHelpers'
import { COLORS } from '../materials'
import { PostInsulator } from '../Insulator'

// Air-break disconnect switch: two post insulators with a pivoting blade
// (drawn closed) bridging them - isolates equipment for maintenance once a
// breaker has already interrupted load current.
export default function Isolator({ position = [0, 0, 0], rotationY = 0, span = 1.4, height = 1.4 }) {
  const bladeGeo = useMemo(() => merge([strut([-span / 2, height, 0], [span / 2, height, 0], 0.04)]), [span, height])

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <PostInsulator position={[-span / 2, 0, 0]} height={height} sheds={6} />
      <PostInsulator position={[span / 2, 0, 0]} height={height} sheds={6} />
      <mesh geometry={bladeGeo} castShadow>
        <meshStandardMaterial color={COLORS.galvanized} roughness={0.4} metalness={0.85} />
      </mesh>
    </group>
  )
}
