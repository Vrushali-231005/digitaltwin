import * as THREE from 'three'
import { usePbr, COLORS } from '../materials'
import { PostInsulator } from '../Insulator'

const ringGeo = new THREE.TorusGeometry(0.16, 0.02, 8, 20)
const capGeo = new THREE.SphereGeometry(0.09, 10, 8)

export default function Arrester({ position = [0, 0, 0], height = 1.5 }) {
  const concrete = usePbr('concrete', { repeat: [1, 1] })
  return (
    <group position={position}>
      <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.6, 0.2, 0.6]} />
        <meshStandardMaterial {...concrete} color={COLORS.concrete} roughness={0.95} />
      </mesh>
      <PostInsulator position={[0, 0.2, 0]} height={height} sheds={8} color={new THREE.Color('#6b6f5a')} />
      <mesh position={[0, height + 0.22, 0]} geometry={ringGeo} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <meshStandardMaterial color={COLORS.galvanized} roughness={0.4} metalness={0.8} />
      </mesh>
      {/* red surge-counter cap - the little red dial visible atop real arresters */}
      <mesh position={[0, height + 0.32, 0]} geometry={capGeo} castShadow>
        <meshStandardMaterial color={'#c82f2f'} roughness={0.4} metalness={0.2} />
      </mesh>
    </group>
  )
}
