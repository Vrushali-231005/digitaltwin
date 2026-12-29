import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useSimStore } from './simStore'

const TRANSITION = 1.6 // seconds - how long the auto fly-to takes

// When a scenario calls focusCameraOn(), this flies the camera to that point
// once over TRANSITION seconds, then stops touching the camera entirely -
// the user gets full manual orbit/zoom/pan back immediately after arriving,
// instead of the camera fighting their input for the rest of the scenario.
export default function CameraDirector() {
  const { camera } = useThree()
  const lastFocusRef = useRef(null)
  const transitionStartRef = useRef(0)
  const fromPos = useRef(new THREE.Vector3())
  const fromTarget = useRef(new THREE.Vector3())

  useFrame((state) => {
    const s = useSimStore.getState()
    const focus = s.cameraFocus
    if (!focus || s.camMode !== 'orbit') return
    const controls = state.controls
    if (!controls) return

    if (focus !== lastFocusRef.current) {
      lastFocusRef.current = focus
      transitionStartRef.current = state.clock.elapsedTime
      fromPos.current.copy(camera.position)
      fromTarget.current.copy(controls.target)
    }

    const elapsed = state.clock.elapsedTime - transitionStartRef.current
    if (elapsed > TRANSITION) return // arrived - hand control back to the user

    const f = THREE.MathUtils.smoothstep(elapsed / TRANSITION, 0, 1)
    const targetPos = new THREE.Vector3(...focus.position)
    const targetLook = new THREE.Vector3(...focus.target)
    camera.position.lerpVectors(fromPos.current, targetPos, f)
    controls.target.lerpVectors(fromTarget.current, targetLook, f)
    controls.update()
  })

  return null
}
