import { usePbr, COLORS } from '../materials'
import { PostInsulator } from '../Insulator'

function Rack({ position, rotationY, units, unitColor, unitHeight, unitRadius, concrete }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
        <boxGeometry args={[units.length * 1.3 + 0.6, 0.2, 2.2]} />
        <meshStandardMaterial {...concrete} color={COLORS.concrete} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[units.length * 1.3 + 0.4, 0.7, 1.8]} />
        <meshStandardMaterial color={COLORS.steelDark} roughness={0.55} metalness={0.6} />
      </mesh>
      {units.map((ux, i) => (
        <group key={i} position={[ux, 0.9, 0]}>
          <mesh position={[0, unitHeight / 2, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[unitRadius, unitRadius, unitHeight, 14]} />
            <meshStandardMaterial color={unitColor} roughness={0.4} metalness={0.5} />
          </mesh>
          <PostInsulator position={[0, unitHeight, 0]} height={0.7} sheds={4} />
        </group>
      ))}
    </group>
  )
}

// Shunt capacitor bank: racks of power capacitor cans providing reactive
// power (kVAR) support to hold up bus voltage under heavy load.
export function CapacitorBank({ position = [0, 0, 0], rotationY = 0 }) {
  const concrete = usePbr('concrete', { repeat: [2, 1] })
  const units = [-1.3, 0, 1.3]
  return <Rack position={position} rotationY={rotationY} units={units} unitColor={'#94969b'} unitHeight={1.5} unitRadius={0.4} concrete={concrete} />
}

// Shunt reactor: oil-filled inductor coils that absorb excess reactive
// power on lightly-loaded lines to prevent overvoltage.
export function ReactorBank({ position = [0, 0, 0], rotationY = 0 }) {
  const concrete = usePbr('concrete', { repeat: [2, 1] })
  const units = [-0.8, 0.8]
  return <Rack position={position} rotationY={rotationY} units={units} unitColor={COLORS.transformerTank} unitHeight={1.9} unitRadius={0.55} concrete={concrete} />
}
