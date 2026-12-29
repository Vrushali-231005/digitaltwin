import Tower from './Tower'
import SimWire from './sim/SimWire'
import Clickable from './Clickable'
import { COLORS } from './materials'
import { localAttachPoints, worldPoint } from './lib/towerLayout'
import { DEADEND_Z, DEADEND_CONFIG, LINE_X, BUS1_Z, BUS2_Z, BAY_X, TRANSFORMER_ROW_Z, TRANSFORMER_X, CAPBANK_X, REACTOR_X } from './layout'
import BusRow, { busTapPoint } from './substation/BusRow'
import Bay from './substation/Bay'
import Transformer from './substation/Transformer'
import { CapacitorBank, ReactorBank } from './substation/CapReactorBank'
import AuxiliaryEquipment from './substation/AuxiliaryEquipment'
import { CCTV } from './facility/FacilityProps'
import FacilityCluster from './facility/FacilityCluster'

const BAY_NAMES = [
  'Bay 1 · Incoming Line',
  'Bay 2 · Generation Tie',
  'Bay 3 · Transformer T1',
  'Bay 4 · Transformer T2',
  'Bay 5 · Transformer T3',
  'Bay 6 · Transformer T4',
  'Bay 7 · Capacitor Bank',
  'Bay 8 · Distribution Feeder',
]

export default function Substation() {
  const deadEndPos = [LINE_X, 0, DEADEND_Z]
  const attach = localAttachPoints(DEADEND_CONFIG)
  const phasePoints = [attach.phaseA, attach.phaseB, attach.phaseC].map((p) => worldPoint(p, deadEndPos, 0))

  return (
    <group>
      <Tower position={deadEndPos} config={DEADEND_CONFIG} id="deadend-tower" label="Dead-End Tower" />

      <BusRow id="busbar-1" label="Main Bus 1 (220kV)" xs={BAY_X} z={BUS1_Z} />
      <BusRow id="busbar-2" label="Main Bus 2 (220kV)" xs={BAY_X} z={BUS2_Z} />

      {phasePoints.map((p, i) => (
        <SimWire key={i} a={p} b={busTapPoint(LINE_X, BUS1_Z, i)} sag={0.7} radius={0.05} edgeId="incoming-line" />
      ))}

      {BAY_X.map((x, i) => (
        <Bay key={i} index={i} x={x} z0={BUS1_Z} z1={BUS2_Z} name={BAY_NAMES[i]} />
      ))}

      {TRANSFORMER_X.map((x, ti) => (
        <group key={ti}>
          <Clickable id={`stepdown-${ti + 1}`} catalogId="step-down-transformer" label={`Step-down Transformer T${ti + 1}`}>
            <Transformer position={[x, 0, TRANSFORMER_ROW_Z]} tint={ti % 2 ? COLORS.transformerTankAlt : COLORS.transformerTank} />
          </Clickable>
          {[-1.6, 0, 1.6].map((bz, i) => (
            <SimWire key={i} a={busTapPoint(x, BUS2_Z, i)} b={[x, 4.3, TRANSFORMER_ROW_Z + bz]} sag={1.4} radius={0.045} edgeId={`stepdown-${ti + 1}`} />
          ))}
        </group>
      ))}

      <Clickable id="capbank-1" catalogId="capacitor-bank" label="Capacitor Bank">
        <CapacitorBank position={[CAPBANK_X, 0, TRANSFORMER_ROW_Z]} />
      </Clickable>
      <Clickable id="reactor-1" catalogId="reactor" label="Shunt Reactor">
        <ReactorBank position={[REACTOR_X, 0, TRANSFORMER_ROW_Z]} />
      </Clickable>

      <AuxiliaryEquipment x={-88} zs={[35, 55, 75, 95]} />

      <FacilityCluster position={[75, 0, 145]} rotationY={Math.PI} />

      <Clickable id="cctv-1" catalogId="security-surveillance-system" label="Perimeter CCTV">
        <CCTV position={[8, 0, 150]} rotationY={Math.PI} />
      </Clickable>
    </group>
  )
}
