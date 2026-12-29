import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PointerLockControls } from '@react-three/drei'
import * as THREE from 'three'
import { useSimStore } from './simStore'

// The practical stand-in for VR/WebXR inspection: click to lock the mouse,
// WASD to walk the yard, Shift to jog, Esc (or the HUD button) to leave.
export default function WalkCamera() {
  const camMode = useSimStore((s) => s.camMode)
  const { camera } = useThree()
  const keys = useRef({})

  useEffect(() => {
    if (camMode !== 'walk') return
    camera.position.set(0, 3, 130)
    camera.lookAt(0, 3, 90)
    const down = (e) => {
      keys.current[e.code] = true
    }
    const up = (e) => {
      keys.current[e.code] = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [camMode, camera])

  useFrame((_, delta) => {
    if (camMode !== 'walk') return
    const speed = (keys.current['ShiftLeft'] ? 24 : 9) * delta
    const dir = new THREE.Vector3()
    camera.getWorldDirection(dir)
    dir.y = 0
    dir.normalize()
    const right = new THREE.Vector3().crossVectors(dir, camera.up).normalize()
    if (keys.current['KeyW']) camera.position.addScaledVector(dir, speed)
    if (keys.current['KeyS']) camera.position.addScaledVector(dir, -speed)
    if (keys.current['KeyD']) camera.position.addScaledVector(right, speed)
    if (keys.current['KeyA']) camera.position.addScaledVector(right, -speed)
    camera.position.y = THREE.MathUtils.clamp(camera.position.y, 1.6, 80)
  })

  if (camMode !== 'walk') return null
  return <PointerLockControls />
}
