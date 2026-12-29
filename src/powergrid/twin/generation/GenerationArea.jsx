import Fence from '../Fence'
import Transformer from '../substation/Transformer'
import EquipmentCabinet from '../substation/EquipmentCabinet'
import GeneratorUnit from './GeneratorUnit'
import GenerationHall from './GenerationHall'
import SolarArray from './SolarArray'
import BatteryContainer from './BatteryContainer'
import Clickable from '../Clickable'
import Wire from '../Wire'
import SimWire from '../sim/SimWire'
import { COLORS } from '../materials'
import { GEN_FENCE, GEN_TIE_X, BUS1_Z } from '../layout'
import { busTapPoint } from '../substation/BusRow'

const HALL = [-205, 65]
const GEN_Z = [55, 90]
const STEPUP_X = -140
const STEPUP_Z = [55, 90]

export default function GenerationArea() {
  return (
    <group>
      <Fence bounds={GEN_FENCE} />

      <Clickable id="generation-plant-1" catalogId="generation-plant" label="Generation Plant">
        <GenerationHall position={[HALL[0], 0, HALL[1]]} rotationY={0} />
      </Clickable>

      {GEN_Z.map((z, i) => (
        <Clickable key={i} id={`generator-${i + 1}`} catalogId="generator" label={`Generator G${i + 1}`}>
          <GeneratorUnit position={[-178, 0, z]} />
        </Clickable>
      ))}

      {STEPUP_Z.map((z, i) => (
        <group key={i}>
          <Clickable id={`stepup-${i + 1}`} catalogId="step-up-transformer" label={`Step-up Transformer T${i + 1}`}>
            <Transformer position={[STEPUP_X, 0, z]} tint={COLORS.transformerTankAlt} />
          </Clickable>
          <Wire a={[-178 + 2.1, 1.65, z]} b={[STEPUP_X - 1.6, 0.55, z]} sag={0.15} radius={0.09} color={'#c9a227'} />
          {[-1.6, 0, 1.6].map((bz, k) => (
            <SimWire
              key={k}
              a={[STEPUP_X, 4.3, z + bz]}
              b={busTapPoint(GEN_TIE_X, BUS1_Z, k)}
              sag={3.2}
              radius={0.045}
              edgeId={`gen${i + 1}-tie`}
            />
          ))}
        </group>
      ))}

      <Clickable id="dieselgen-1" catalogId="diesel-generator" label="Diesel Generator (Backup)">
        <EquipmentCabinet position={[HALL[0], 0, 108]} size={[3.4, 2, 1.6]} color={'#4a5560'} />
      </Clickable>

      <Clickable id="bess-1" catalogId="battery-energy-storage-system" label="Battery Energy Storage System">
        <BatteryContainer position={[-165, 0, 122]} count={3} />
      </Clickable>

      <Clickable id="solar-1" catalogId="renewable-energy-plant" label="Solar Plant">
        <SolarArray position={[-205, 0, 128]} rows={3} cols={7} />
      </Clickable>

      <SimWire a={[-165, 2.3, 122]} b={[STEPUP_X - 1.6, 0.6, 90]} sag={0.6} radius={0.04} edgeId="bess" flowColor="#7fffb0" />
      <SimWire a={[-205, 4.2, 128]} b={[-178, 0.6, 108]} sag={0.6} radius={0.035} edgeId="solar" flowColor="#ffe27f" />
    </group>
  )
}
