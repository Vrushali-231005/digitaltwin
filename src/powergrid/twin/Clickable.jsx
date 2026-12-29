import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useTwinStore } from './store'

// Module-scope (not React state) registry of instanceId -> Object3D, so the
// selection-highlight box can look up world bounds without re-rendering the
// whole scene graph every time something mounts.
export const objectRefs = new Map()

// Most wrapped components apply their own `position` prop to a *child*
// group/mesh rather than to the Clickable wrapper itself, so the wrapper's
// own getWorldPosition() is often just wherever its parent happens to sit
// (frequently ~world origin) - not where the equipment actually is. Bounding
// -box center over the whole subtree gets the real location regardless of
// which level in the hierarchy carries the offset.
export function getWorldCenter(id, target = new THREE.Vector3()) {
  const obj = objectRefs.get(id)
  if (!obj) return null
  const box = new THREE.Box3().setFromObject(obj)
  if (box.isEmpty()) {
    obj.getWorldPosition(target)
    return target
  }
  box.getCenter(target)
  return target
}

// Wraps a piece of equipment so it's clickable in the 3D view. `id` must be
// unique per physical instance (so the highlight targets the right mesh);
// `catalogId` points at the shared description/specs in componentCatalog.js
// since many instances (e.g. every circuit breaker) share the same info.
export default function Clickable({ id, catalogId, label, children }) {
  const ref = useRef(null)
  const select = useTwinStore((s) => s.select)
  const hover = useTwinStore((s) => s.hover)

  useEffect(() => {
    if (ref.current) objectRefs.set(id, ref.current)
    return () => {
      if (objectRefs.get(id) === ref.current) objectRefs.delete(id)
    }
  }, [id])

  return (
    <group
      ref={ref}
      onClick={(e) => {
        e.stopPropagation()
        select(id, catalogId, label)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        hover(id)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={(e) => {
        e.stopPropagation()
        hover(null)
        document.body.style.cursor = 'auto'
      }}
    >
      {children}
    </group>
  )
}
