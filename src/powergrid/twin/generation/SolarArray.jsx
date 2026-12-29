import { useMemo } from 'react'
import * as THREE from 'three'

// A ground-mount solar field: rows of tilted panel tables on steel racks.
export default function SolarArray({ position = [0, 0, 0], rotationY = 0, rows = 4, cols = 6 }) {
  const panels = useMemo(() => {
    const list = []
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        list.push([c * 3 - ((cols - 1) * 3) / 2, r * 4.2 - ((rows - 1) * 4.2) / 2])
      }
    }
    return list
  }, [rows, cols])

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {panels.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.6, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 1.2, 6]} />
            <meshStandardMaterial color={'#5a5f65'} roughness={0.6} metalness={0.6} />
          </mesh>
          <mesh position={[0, 1.25, -0.55]} rotation={[-0.45, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.6, 0.06, 1.5]} />
            <meshStandardMaterial color={'#0d1b3a'} roughness={0.25} metalness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
