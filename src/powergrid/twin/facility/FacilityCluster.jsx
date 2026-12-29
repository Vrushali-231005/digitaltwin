import ControlBuilding from '../substation/ControlBuilding'
import EquipmentCabinet from '../substation/EquipmentCabinet'
import { AntennaMast, WeatherStation, CCTV } from './FacilityProps'
import Clickable from '../Clickable'
import { COLORS } from '../materials'

// The control building plus everything logically attached to it: comms
// mast, weather station, RTU, protection/relay panels and a fire cache.
export default function FacilityCluster({ position = [0, 0, 0], rotationY = 0 }) {
  const [x, , z] = position

  return (
    <group>
      <Clickable id="control-building-1" catalogId="control-center" label="Control Building">
        <ControlBuilding position={position} rotationY={rotationY} />
      </Clickable>

      <Clickable id="comms-1" catalogId="communication-network" label="Communication Mast (also carries GPS Time Sync)">
        <AntennaMast position={[x + 5.5, 0, z - 4]} />
      </Clickable>
      <Clickable id="pmu-1" catalogId="phasor-measurement-unit" label="Phasor Measurement Unit">
        <mesh position={[x + 5.85, 2.6, z - 4]} castShadow>
          <boxGeometry args={[0.22, 0.16, 0.16]} />
          <meshStandardMaterial color={'#1f8a4c'} roughness={0.4} metalness={0.3} />
        </mesh>
      </Clickable>

      <Clickable id="weather-1" catalogId="weather-monitoring-station" label="Weather Station">
        <WeatherStation position={[x - 5.5, 0, z - 4]} />
      </Clickable>

      <Clickable id="rtu-1" catalogId="remote-terminal-unit" label="Remote Terminal Unit">
        <EquipmentCabinet position={[x - 5.5, 0, z + 4]} rotationY={rotationY} size={[0.9, 1.3, 0.7]} color={COLORS.steelDark} />
      </Clickable>
      <Clickable id="relaypanel-1" catalogId="protection-panels" label="Protection & Relay Panels">
        <EquipmentCabinet position={[x - 3.5, 0, z + 4]} rotationY={rotationY} size={[1.4, 1.5, 0.7]} color={'#4a5560'} />
      </Clickable>
      <Clickable id="fireprotection-1" catalogId="fire-protection-system" label="Fire Protection Cache">
        <EquipmentCabinet position={[x + 4, 0, z + 4]} rotationY={rotationY} size={[1, 1.2, 0.8]} color={'#8a2f2f'} vents={false} />
      </Clickable>
    </group>
  )
}
