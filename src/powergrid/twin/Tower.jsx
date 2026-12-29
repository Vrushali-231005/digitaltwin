import { useMemo } from 'react'
import * as THREE from 'three'
import { buildTowerGeometry } from './lib/buildTower'
import { TOWER, localAttachPoints } from './lib/towerLayout'
import { usePbr, COLORS } from './materials'
import { SuspensionString } from './Insulator'
import Clickable from './Clickable'

const pierGeo = new THREE.BoxGeometry(0.9, 0.6, 0.9)

export default function Tower({ position = [0, 0, 0], rotationY = 0, config = TOWER, id = 'tower', label = 'Transmission Tower' }) {
  const geo = useMemo(() => buildTowerGeometry(config), [config])
  const metal = usePbr('metal_plate', { repeat: [3, 3] })
  const concrete = usePbr('concrete', { repeat: [1, 1] })
  const attach = useMemo(() => localAttachPoints(config), [config])
  const w0 = config.baseHalf

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <Clickable id={id} catalogId="transmission-tower" label={label}>
        <group>
          <mesh geometry={geo} castShadow receiveShadow>
            <meshStandardMaterial {...metal} color={COLORS.galvanized} roughness={0.75} metalness={0.85} />
          </mesh>

          {[
            [w0, -0.3, w0],
            [w0, -0.3, -w0],
            [-w0, -0.3, w0],
            [-w0, -0.3, -w0],
          ].map((p, i) => (
            <mesh key={i} position={p} geometry={pierGeo} castShadow receiveShadow>
              <meshStandardMaterial {...concrete} color={COLORS.concrete} roughness={0.95} />
            </mesh>
          ))}
        </group>
      </Clickable>

      <Clickable id={`${id}-insulator-a`} catalogId="insulator" label={`Insulator String — ${label}`}>
        <SuspensionString from={attach.phaseA} />
      </Clickable>
      <Clickable id={`${id}-insulator-c`} catalogId="insulator" label={`Insulator String — ${label}`}>
        <SuspensionString from={attach.phaseC} />
      </Clickable>
      <Clickable id={`${id}-insulator-b`} catalogId="insulator" label={`Insulator String — ${label}`}>
        <SuspensionString from={attach.phaseB} height={1.2} sheds={8} />
      </Clickable>
    </group>
  )
}

export { TOWER }
