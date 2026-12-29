import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useTwinStore } from './store'
import { objectRefs } from './Clickable'

export default function SelectionHighlight() {
  const selectedId = useTwinStore((s) => s.selectedInstanceId)
  const boxRef = useRef(null)
  const ringRef = useRef(null)
  const box = useMemo(() => new THREE.Box3(), [])
  const size = useMemo(() => new THREE.Vector3(), [])
  const center = useMemo(() => new THREE.Vector3(), [])
  const visible = useRef(false)

  useEffect(() => {
    const obj = selectedId != null ? objectRefs.get(selectedId) : null
    if (!obj || !boxRef.current || !ringRef.current) {
      visible.current = false
      if (boxRef.current) boxRef.current.visible = false
      if (ringRef.current) ringRef.current.visible = false
      return
    }
    box.setFromObject(obj)
    box.getSize(size)
    box.getCenter(center)
    boxRef.current.position.copy(center)
    boxRef.current.scale.set(Math.max(size.x, 0.4) + 0.3, Math.max(size.y, 0.4) + 0.3, Math.max(size.z, 0.4) + 0.3)
    boxRef.current.visible = true
    ringRef.current.position.set(center.x, box.min.y + 0.03, center.z)
    const ringR = Math.max(size.x, size.z) * 0.65 + 0.4
    ringRef.current.scale.set(ringR, ringR, 1)
    ringRef.current.visible = true
    visible.current = true
  }, [selectedId, box, size, center])

  useFrame(({ clock }) => {
    if (!visible.current) return
    const t = clock.getElapsedTime()
    const pulse = 0.55 + Math.sin(t * 3) * 0.25
    if (boxRef.current) boxRef.current.material.opacity = pulse
    if (ringRef.current) ringRef.current.material.opacity = pulse * 0.8
    if (ringRef.current) ringRef.current.rotation.z = t * 0.6
  })

  return (
    <group>
      <mesh ref={boxRef} visible={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color={'#22d3ee'} wireframe transparent opacity={0.6} depthTest={false} />
      </mesh>
      <mesh ref={ringRef} visible={false} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.85, 1, 32]} />
        <meshBasicMaterial color={'#22d3ee'} transparent opacity={0.5} depthTest={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}
