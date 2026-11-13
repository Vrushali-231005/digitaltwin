import * as THREE from 'three';

// Finds the true skeletal root bone: the first Bone in the hierarchy with no
// Bone ancestor. (A SkinnedMesh's own `skeleton.bones[0]` is unreliable for
// this — it's just whichever bone that particular mesh's skin weights
// referenced first, not necessarily the hierarchy root.)
function findRootBoneName(object) {
  let root = null;
  object.traverse((o) => {
    if (root || !o.isBone) return;
    let p = o.parent;
    while (p && !p.isBone) p = p.parent;
    if (!p) root = o;
  });
  return root?.name ?? null;
}

// Mocap walk clips (Mixamo and similar) often bake in forward translation
// on the root bone — the character actually paces forward within the clip
// itself ("root motion"). Since a worker's world position/rotation here is
// already fully driven externally (see useWorkerBehavior / TaskWorker),
// that baked-in translation is redundant, and worse: it snaps back to the
// start pose every time the clip loops, which reads as a backward flicker
// mid-stride. This locks the root bone's horizontal (X/Z) position to its
// first-frame value for every keyframe, keeping only whatever vertical (Y)
// bob the clip authored — the natural up/down sway of walking.
const processed = new WeakSet();

export function stripRootMotion(object, clips) {
  if (processed.has(clips)) return; // fbx.animations is shared across instances of the same model
  processed.add(clips);

  const rootName = findRootBoneName(object);
  if (!rootName) return;
  clips.forEach((clip) => {
    const track = clip.tracks.find((t) => t.name === `${rootName}.position`);
    if (!track || !(track instanceof THREE.VectorKeyframeTrack)) return;
    const values = track.values;
    const x0 = values[0];
    const z0 = values[2];
    for (let i = 0; i < values.length; i += 3) {
      values[i] = x0;
      values[i + 2] = z0;
    }
  });
}
