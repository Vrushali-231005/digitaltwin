import { useRef } from 'react';
import * as THREE from 'three';

// Drives a ref'd object3D along a looping array of [x,y,z] waypoints at a
// constant speed, keeping it oriented toward its direction of travel.
// Returns a tick(delta) function plus a `moving` flag on the returned state.
export function usePathFollower(path, speed = 1.4) {
  const state = useRef({
    segment: 0,
    t: 0,
    from: new THREE.Vector3(...path[0]),
    to: new THREE.Vector3(...path[1 % path.length]),
  });

  function tick(object, delta) {
    const s = state.current;
    const segLen = s.from.distanceTo(s.to) || 0.0001;
    s.t += (speed * delta) / segLen;

    if (s.t >= 1) {
      s.t = 0;
      s.segment = (s.segment + 1) % path.length;
      s.from = s.to;
      s.to = new THREE.Vector3(...path[(s.segment + 1) % path.length]);
    }

    const pos = new THREE.Vector3().lerpVectors(s.from, s.to, s.t);
    object.position.set(pos.x, pos.y, pos.z);

    const dir = new THREE.Vector3().subVectors(s.to, s.from);
    if (dir.lengthSq() > 0.0001) {
      const angle = Math.atan2(dir.x, dir.z);
      object.rotation.y = angle;
    }
  }

  return tick;
}
