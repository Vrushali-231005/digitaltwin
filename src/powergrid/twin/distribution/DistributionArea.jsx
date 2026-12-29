import Fence from '../Fence'
import Transformer from '../substation/Transformer'
import EquipmentCabinet from '../substation/EquipmentCabinet'
import Pole, { poleAttachPoints } from './Pole'
import LoadBuilding from './LoadBuilding'
import EVCharger from './EVCharger'
import Clickable from '../Clickable'
import Wire from '../Wire'
import SimWire from '../sim/SimWire'
import { COLORS } from '../materials'
import { DIST_FENCE, BUS2_Z, FEEDER_BAY_X } from '../layout'
import { busTapPoint } from '../substation/BusRow'

const STEPDOWN_POS = [130, 0, 60]
const RMU_POS = [146, 0, 60]
const POLE_X = [162, 178, 194]
const POLE_Z = 60

export default function DistributionArea() {
  const poleAttach = POLE_X.map((x) => poleAttachPoints([x, 0, POLE_Z]))

  return (
    <group>
      <Fence bounds={DIST_FENCE} gate={{ wall: 'west', at: 82 }} />

      <Clickable id="stepdown-dist-1" catalogId="step-down-transformer" label="Step-down Transformer (33kV/11kV)">
        <Transformer position={STEPDOWN_POS} tint={'#4a5a3f'} />
      </Clickable>

      {[-1.6, 0, 1.6].map((bz, k) => (
        <SimWire key={k} a={[STEPDOWN_POS[0], 4.3, STEPDOWN_POS[2] + bz]} b={busTapPoint(FEEDER_BAY_X, BUS2_Z, k)} sag={2.6} radius={0.045} edgeId="dist-feed" />
      ))}

      <Clickable id="rmu-1" catalogId="ring-main-unit" label="Ring Main Unit">
        <EquipmentCabinet position={RMU_POS} rotationY={Math.PI / 2} size={[1.6, 1.4, 1]} color={'#3b5a7a'} />
      </Clickable>
      <Wire a={[STEPDOWN_POS[0] + 1.6, 0.6, STEPDOWN_POS[2]]} b={[RMU_POS[0] - 0.8, 0.9, RMU_POS[2]]} sag={0.1} radius={0.06} color={'#c9a227'} />

      <Clickable id="smartmeter-1" catalogId="smart-meter" label="Smart Meter">
        <mesh position={[RMU_POS[0] + 1.4, 1.1, RMU_POS[2]]} castShadow>
          <boxGeometry args={[0.3, 0.4, 0.12]} />
          <meshStandardMaterial color={'#e7e9ea'} roughness={0.4} metalness={0.2} />
        </mesh>
      </Clickable>

      {POLE_X.map((x, i) => (
        <Pole key={i} position={[x, 0, POLE_Z]} />
      ))}

      <Clickable id="recloser-1" catalogId="recloser" label="Recloser">
        <EquipmentCabinet position={[POLE_X[0], 0, POLE_Z + 1.4]} size={[0.5, 0.9, 0.4]} color={COLORS.steelDark} />
      </Clickable>
      <Clickable id="sectionalizer-1" catalogId="sectionalizer" label="Sectionalizer">
        <EquipmentCabinet position={[POLE_X[1], 0, POLE_Z + 1.4]} size={[0.5, 0.9, 0.4]} color={'#4a5560'} />
      </Clickable>

      <Clickable id="feeder-1" catalogId="feeder" label="11kV Feeder">
        <group>
          <SimWire a={[RMU_POS[0] + 0.8, 1.3, RMU_POS[2]]} b={poleAttach[0][1]} sag={0.4} radius={0.03} edgeId="feeder-11kv" flowColor="#8fe0ff" />
          {poleAttach.slice(0, -1).map((pts, i) => (
            <group key={i}>
              {pts.map((p, k) => (
                <SimWire key={k} a={p} b={poleAttach[i + 1][k]} sag={0.6} radius={0.03} edgeId="feeder-11kv" flowColor="#8fe0ff" />
              ))}
            </group>
          ))}
        </group>
      </Clickable>

      <Clickable id="distline-1" catalogId="distribution-lines" label="Distribution Lines">
        <group>
          <SimWire a={poleAttach[2][1]} b={[POLE_X[2] + 10, 8, POLE_Z + 6]} sag={0.5} radius={0.025} edgeId="service" flowColor="#8fe0ff" />
        </group>
      </Clickable>

      <Clickable id="servicetransformer-1" catalogId="service-transformer" label="Service Transformer">
        <group position={[POLE_X[2] + 10, 0, POLE_Z + 6]}>
          <mesh position={[0, 7.5, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.3, 0.3, 0.7, 12]} />
            <meshStandardMaterial color={COLORS.transformerTank} roughness={0.5} metalness={0.5} />
          </mesh>
          <mesh position={[0, 3.9, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.13, 7.8, 8]} />
            <meshStandardMaterial color={'#5a4632'} roughness={0.9} />
          </mesh>
        </group>
      </Clickable>

      <Clickable id="servicedrop-1" catalogId="service-drop" label="Service Drop">
        <SimWire a={[POLE_X[2] + 10, 7.2, POLE_Z + 6]} b={[168, 3.2, 92]} sag={0.3} radius={0.018} edgeId="service" flowColor="#8fe0ff" />
      </Clickable>

      <Clickable id="residential-1" catalogId="residential-load" label="Residential Load">
        <LoadBuilding position={[168, 0, 96]} kind="residential" rotationY={0.3} />
      </Clickable>
      <Clickable id="residential-2" catalogId="residential-load" label="Residential Load">
        <LoadBuilding position={[184, 0, 100]} kind="residential" rotationY={-0.2} />
      </Clickable>
      <Clickable id="commercial-1" catalogId="commercial-load" label="Commercial Load">
        <LoadBuilding position={[142, 0, 100]} kind="commercial" rotationY={0.1} />
      </Clickable>
      <Clickable id="industrial-1" catalogId="industrial-load" label="Industrial Load">
        <LoadBuilding position={[195, 0, 88]} kind="industrial" rotationY={-0.3} />
      </Clickable>

      <Clickable id="ev-1" catalogId="electric-vehicle-charging-station" label="EV Charging Station">
        <EVCharger position={[150, 0, 88]} rotationY={0.2} />
      </Clickable>
    </group>
  )
}
