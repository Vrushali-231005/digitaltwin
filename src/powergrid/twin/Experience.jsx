import { useMemo, useRef } from 'react'
import { OrbitControls, Environment } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, SSAO } from '@react-three/postprocessing'
import Ground from './Ground'
import Fence from './Fence'
import Tower from './Tower'
import PowerLine from './PowerLine'
import Substation from './Substation'
import Trees from './Trees'
import GenerationArea from './generation/GenerationArea'
import DistributionArea from './distribution/DistributionArea'
import SelectionHighlight from './SelectionHighlight'
import EffectsLayer from './sim/EffectsLayer'
import { useSimStore } from './sim/simStore'
import { LINE_TOWER_Z, LINE_X, DEADEND_Z, DEADEND_CONFIG, FENCE, GATE } from './layout'
import { TOWER } from './lib/towerLayout'

const FOG_BY_WEATHER = {
  clear: ['#c9d8de', 0.0007],
  rain: ['#8b98a0', 0.0016],
  storm: ['#6b7680', 0.0022],
}

export default function Experience() {
  const sunRef = useRef(null)
  const camMode = useSimStore((s) => s.camMode)
  const weatherType = useSimStore((s) => s.weather.type)
  const [fogColor, fogDensity] = FOG_BY_WEATHER[weatherType] ?? FOG_BY_WEATHER.clear

  const spans = useMemo(() => {
    const zs = [...LINE_TOWER_Z].sort((a, b) => a - b)
    const list = zs.map((z) => ({ position: [LINE_X, 0, z], rotationY: 0, config: TOWER }))
    list.push({ position: [LINE_X, 0, DEADEND_Z], rotationY: 0, config: DEADEND_CONFIG })
    return list
  }, [])

  return (
    <>
      <Environment files="/hdri/farm_field.hdr" background blur={0.03} backgroundIntensity={1} />
      <fogExp2 attach="fog" args={[fogColor, fogDensity]} />

      <hemisphereLight args={['#dfeaf2', '#3a4530', 0.4]} />
      <directionalLight
        ref={sunRef}
        position={[220, 240, 140]}
        target-position={[0, 0, 90]}
        intensity={1.6}
        color={'#fff3d8'}
        castShadow
        shadow-mapSize-width={4096}
        shadow-mapSize-height={4096}
        shadow-camera-left={-280}
        shadow-camera-right={260}
        shadow-camera-top={260}
        shadow-camera-bottom={-40}
        shadow-camera-near={10}
        shadow-camera-far={650}
        shadow-bias={-0.0003}
      />

      <Ground />
      <Fence bounds={FENCE} gate={{ wall: 'south', at: GATE.x }} />

      {LINE_TOWER_Z.map((z, i) => (
        <Tower key={i} position={[LINE_X, 0, z]} id={`line-tower-${i + 1}`} label={`Transmission Tower L${i + 1}`} />
      ))}
      <PowerLine spans={spans} />

      <Substation />
      <GenerationArea />
      <DistributionArea />
      <Trees />

      <SelectionHighlight />
      <EffectsLayer />

      {camMode === 'orbit' && (
        <OrbitControls
          makeDefault
          target={[0, 10, 90]}
          minDistance={12}
          maxDistance={520}
          maxPolarAngle={Math.PI / 2 - 0.03}
          enableDamping
          dampingFactor={0.08}
        />
      )}

      <EffectComposer multisampling={4} enableNormalPass>
        <SSAO radius={0.25} intensity={18} luminanceInfluence={0.4} color="black" worldDistanceThreshold={20} worldDistanceFalloff={5} worldProximityThreshold={1} worldProximityFalloff={1} />
        <Bloom luminanceThreshold={1.05} luminanceSmoothing={0.3} intensity={0.45} mipmapBlur />
        <Vignette eskil={false} offset={0.15} darkness={0.5} />
      </EffectComposer>
    </>
  )
}
