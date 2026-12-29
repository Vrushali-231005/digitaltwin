import EquipmentCabinet from './EquipmentCabinet'
import Clickable from '../Clickable'
import { COLORS } from '../materials'

// A row of power-electronics / protection cabinets along the yard's inner
// west fence: SVC, STATCOM, harmonic filter and an NGR cabinet.
export default function AuxiliaryEquipment({ x, zs }) {
  return (
    <group>
      <Clickable id="svc-1" catalogId="static-var-compensator" label="Static VAR Compensator">
        <EquipmentCabinet position={[x, 0, zs[0]]} rotationY={Math.PI / 2} size={[3.2, 2.4, 1.6]} color={'#3b5a7a'} />
      </Clickable>
      <Clickable id="statcom-1" catalogId="statcom" label="STATCOM">
        <EquipmentCabinet position={[x, 0, zs[1]]} rotationY={Math.PI / 2} size={[3.2, 2.4, 1.6]} color={'#3b5a7a'} />
      </Clickable>
      <Clickable id="harmonicfilter-1" catalogId="harmonic-filter" label="Harmonic Filter Bank">
        <EquipmentCabinet position={[x, 0, zs[2]]} rotationY={Math.PI / 2} size={[2.2, 1.8, 1.3]} color={COLORS.steelDark} />
      </Clickable>
      <Clickable id="ngr-1" catalogId="neutral-grounding-resistor" label="Neutral Grounding Resistor">
        <EquipmentCabinet position={[x, 0, zs[3]]} rotationY={Math.PI / 2} size={[1.1, 1.6, 1.1]} color={'#6b6f5a'} />
      </Clickable>
    </group>
  )
}
