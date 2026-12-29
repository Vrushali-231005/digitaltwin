import SimEngine from './SimEngine'
import CameraDirector from './CameraDirector'
import SparkBursts from './effects/SparkBursts'
import FireSmoke from './effects/FireSmoke'
import LightningEffect from './effects/LightningEffect'
import WeatherEffects from './effects/WeatherEffects'
import FloodEffect from './effects/FloodEffect'
import DroneProp from './effects/DroneProp'
import TruckProp from './effects/TruckProp'
import EquipmentStatusOverlay from './EquipmentStatusOverlay'
import WalkCamera from './WalkCamera'

// Everything the simulation needs inside the <Canvas> - the state engine,
// scenario-triggered visual effects, and the equipment status overlay.
export default function EffectsLayer() {
  return (
    <>
      <SimEngine />
      <CameraDirector />
      <SparkBursts />
      <FireSmoke />
      <LightningEffect />
      <WeatherEffects />
      <FloodEffect />
      <DroneProp />
      <TruckProp />
      <EquipmentStatusOverlay />
      <WalkCamera />
    </>
  )
}
