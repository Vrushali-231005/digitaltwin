import * as THREE from 'three'
import { COLORS } from '../materials'

const poleGeo = new THREE.CylinderGeometry(0.05, 0.06, 4, 8)
const dishGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.08, 16, 1, true)
const domeGeo = new THREE.SphereGeometry(0.14, 12, 8)

export function AntennaMast({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 2, 0]} geometry={poleGeo} castShadow>
        <meshStandardMaterial color={COLORS.galvanized} roughness={0.5} metalness={0.8} />
      </mesh>
      <mesh position={[0, 3.4, 0]} rotation={[Math.PI / 2, 0, 0]} geometry={dishGeo} castShadow>
        <meshStandardMaterial color={'#e7e9ea'} roughness={0.4} metalness={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 4.05, 0]} geometry={domeGeo} castShadow>
        <meshStandardMaterial color={'#f5f5f0'} roughness={0.3} />
      </mesh>
    </group>
  )
}

const vaneGeo = new THREE.BoxGeometry(0.5, 0.02, 0.18)
const cupArmGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.4, 6)
const cupGeo = new THREE.SphereGeometry(0.05, 8, 6)

export function WeatherStation({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.8, 0]} geometry={poleGeo} scale={[1, 0.45, 1]} castShadow>
        <meshStandardMaterial color={COLORS.galvanized} roughness={0.5} metalness={0.8} />
      </mesh>
      <group position={[0, 3.65, 0]}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, (i / 3) * Math.PI * 2, 0]}>
            <mesh position={[0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]} geometry={cupArmGeo} castShadow>
              <meshStandardMaterial color={'#d8dadd'} roughness={0.5} metalness={0.3} />
            </mesh>
            <mesh position={[0.4, 0, 0]} geometry={cupGeo} castShadow>
              <meshStandardMaterial color={'#d8dadd'} roughness={0.5} metalness={0.3} />
            </mesh>
          </group>
        ))}
      </group>
      <mesh position={[0, 3.3, 0.25]} geometry={vaneGeo} castShadow>
        <meshStandardMaterial color={'#c7cdd1'} roughness={0.5} metalness={0.3} />
      </mesh>
    </group>
  )
}

const camBoxGeo = new THREE.BoxGeometry(0.28, 0.14, 0.14)

export function CCTV({ position = [0, 0, 0], rotationY = 0 }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 1.4, 0]} geometry={poleGeo} scale={[1, 0.35, 1]} castShadow>
        <meshStandardMaterial color={COLORS.galvanized} roughness={0.5} metalness={0.8} />
      </mesh>
      <mesh position={[0.15, 2.05, 0]} rotation={[0, 0, -0.3]} geometry={camBoxGeo} castShadow>
        <meshStandardMaterial color={'#20242a'} roughness={0.4} metalness={0.5} />
      </mesh>
    </group>
  )
}
