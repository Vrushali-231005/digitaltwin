import * as THREE from 'three'

const poleGeo = new THREE.CylinderGeometry(0.09, 0.16, 8, 8)
const armGeo = new THREE.BoxGeometry(1.6, 0.08, 0.08)
const pinGeo = new THREE.ConeGeometry(0.05, 0.14, 8)

// A distribution pole with a cross-arm and three pin insulators, carrying
// the 11 kV lines out to loads.
export default function Pole({ position = [0, 0, 0], rotationY = 0 }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 4, 0]} geometry={poleGeo} castShadow receiveShadow>
        <meshStandardMaterial color={'#5a4632'} roughness={0.9} />
      </mesh>
      <mesh position={[0, 7.75, 0]} geometry={armGeo} castShadow>
        <meshStandardMaterial color={'#4a3a28'} roughness={0.85} />
      </mesh>
      {[-0.65, 0, 0.65].map((x, i) => (
        <mesh key={i} position={[x, 7.85, 0]} geometry={pinGeo} castShadow>
          <meshStandardMaterial color={'#cfd0c8'} roughness={0.4} />
        </mesh>
      ))}
    </group>
  )
}

export function poleAttachPoints(position) {
  return [-0.65, 0, 0.65].map((x) => [position[0] + x, position[1] + 7.9, position[2]])
}
