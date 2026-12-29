import { usePbr, COLORS } from './materials'
import Clickable from './Clickable'
import { FENCE, PAD, GEN_FENCE, GEN_PAD, DIST_FENCE, DIST_PAD, GATE, ROAD_START, WORLD_SIZE } from './layout'

function rectMid(r) {
  return [(r.minX + r.maxX) / 2, (r.minZ + r.maxZ) / 2]
}
function rectSize(r) {
  return [r.maxX - r.minX, r.maxZ - r.minZ]
}

function Pad({ fence, pad, gravel, concrete, id, catalogId, label }) {
  const [fw, fd] = rectSize(fence)
  const [fcx, fcz] = rectMid(fence)
  const [pw, pd] = rectSize(pad)
  const [pcx, pcz] = rectMid(pad)
  return (
    <group>
      <mesh position={[fcx, 0.015, fcz]} receiveShadow>
        <boxGeometry args={[fw, 0.03, fd]} />
        <meshStandardMaterial {...concrete} color={COLORS.concrete} roughness={0.95} />
      </mesh>
      <Clickable id={id} catalogId={catalogId} label={label}>
        <mesh position={[pcx, 0.05, pcz]} receiveShadow castShadow>
          <boxGeometry args={[pw, 0.1, pd]} />
          <meshStandardMaterial {...gravel} roughness={1} />
        </mesh>
      </Clickable>
    </group>
  )
}

function RoadSeg({ x0, z0, x1, z1, width = 6, asphalt }) {
  const len = Math.hypot(x1 - x0, z1 - z0)
  const cx = (x0 + x1) / 2
  const cz = (z0 + z1) / 2
  const angle = Math.atan2(x1 - x0, z1 - z0)
  return (
    <mesh position={[cx, 0.025, cz]} rotation={[0, angle, 0]} receiveShadow>
      <boxGeometry args={[width, 0.05, len]} />
      <meshStandardMaterial {...asphalt} roughness={0.95} />
    </mesh>
  )
}

export default function Ground() {
  const grass = usePbr('aerial_grass_rock', { repeat: [40, 40] })
  const gravel = usePbr('gravel', { repeat: [30, 24] })
  const asphalt = usePbr('asphalt_02', { repeat: [40, 3] })
  const concrete = usePbr('concrete', { repeat: [30, 24] })

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[WORLD_SIZE, WORLD_SIZE]} />
        <meshStandardMaterial {...grass} color={'#a9c17c'} roughness={1} />
      </mesh>

      <Pad fence={FENCE} pad={PAD} gravel={gravel} concrete={concrete} id="switchyard-pad-1" catalogId="switchyard" label="220kV Switchyard" />
      <Pad fence={GEN_FENCE} pad={GEN_PAD} gravel={gravel} concrete={concrete} id="genpad-1" catalogId="generation-plant" label="Generation Yard" />
      <Pad fence={DIST_FENCE} pad={DIST_PAD} gravel={gravel} concrete={concrete} id="dist-pad-1" catalogId="distribution-substation" label="Distribution Substation" />

      <RoadSeg x0={GATE.x} z0={GATE.z} x1={ROAD_START.x} z1={ROAD_START.z} asphalt={asphalt} />
      <RoadSeg x0={FENCE.maxX} z0={95} x1={DIST_FENCE.minX} z1={95} width={5} asphalt={asphalt} />
      <RoadSeg x0={FENCE.minX} z0={95} x1={GEN_FENCE.maxX} z1={95} width={5} asphalt={asphalt} />
    </group>
  )
}
