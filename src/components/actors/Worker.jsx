import { useEffect, useMemo, useRef } from 'react';
import { useAnimations, useFBX } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { clone as cloneSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { useWorkerBehavior } from '../../utils/useWorkerBehavior';
import { stripRootMotion } from '../../utils/stripRootMotion';
import { recordVisit } from '../../utils/trafficHeatmap';

const TARGET_HEIGHT = 1.78; // meters — normalizes whatever unit scale the FBX was exported in
const DEFAULT_MODEL = '/models/standard_walk.fbx';

export default function Worker({
  path,
  speed = 0.75,
  model = DEFAULT_MODEL,
  evacuating = false,
  evacIndex = 0,
  playing = true
}) {
  const outer = useRef();
  const rig = useRef();
  const fbx = useFBX(model);
  useMemo(() => stripRootMotion(fbx, fbx.animations), [fbx]);
  const clone = useMemo(() => cloneSkeleton(fbx), [fbx]);
  const { actions, names } = useAnimations(fbx.animations, rig);
  const tick = useWorkerBehavior(path, speed, evacuating, evacIndex);

  useEffect(() => {
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.frustumCulled = false;
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((m) => {
          if (!m) return;
          m.shininess = 8;
          // Hair/eyebrow/eyelash cards on scanned humans are usually
          // alpha-blended "transparent" planes, which Three.js doesn't
          // depth-sort reliably against the rest of the body — that's what
          // reads as flickering as the camera moves. Alpha-testing instead
          // makes them opaque (depth-tested) so they stop flickering.
          if (m.transparent || (m.map && m.map.format === THREE.RGBAFormat)) {
            m.transparent = false;
            m.alphaTest = 0.5;
            m.depthWrite = true;
          }
          // Small safety margin for any remaining coplanar surfaces.
          m.polygonOffset = true;
          m.polygonOffsetFactor = 1;
          m.polygonOffsetUnits = 1;
        });
      }
    });

    // Normalize scale: Mixamo/Renderpeople FBX exports come in centimeters.
    const box = new THREE.Box3().setFromObject(clone);
    const rawHeight = box.max.y - box.min.y || 1;
    const scale = TARGET_HEIGHT / rawHeight;
    if (rig.current) {
      rig.current.scale.setScalar(scale);
      rig.current.position.y = -box.min.y * scale;
    }
  }, [clone]);

  const walkName = useMemo(() => names.find((n) => /walk/i.test(n)) || names[0], [names]);

  useEffect(() => {
    const action = actions[walkName];
    if (action) {
      action.reset().fadeIn(0.3).play();
    }
    return () => action?.fadeOut(0.3);
  }, [actions, walkName]);

  useEffect(() => {
    const action = actions[walkName];

    if (action) {
      action.paused = !playing;
    }
  }, [actions, walkName, playing]);

  useFrame((_, delta) => {
    if (!playing || !outer.current) return;

    const moving = tick(outer.current, delta);

    actions[walkName]?.setEffectiveTimeScale(
      moving ? (evacuating ? 2.85 : 0.85) : 0
    );

    recordVisit(outer.current.position.x, outer.current.position.z);
  });

  return (
    <group ref={outer}>
      <group ref={rig}>
        <primitive object={clone} />
      </group>
    </group>
  );
}

useFBX.preload(DEFAULT_MODEL);
useFBX.preload('/models/rp_nathan_animated_003_walking.fbx');
