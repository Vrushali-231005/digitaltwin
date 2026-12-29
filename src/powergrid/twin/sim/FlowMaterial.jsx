import { shaderMaterial } from '@react-three/drei'
import { extend } from '@react-three/fiber'
import * as THREE from 'three'

// Tube UVs run 0..1 along the wire's length, so a stripe pattern scrolled
// through uTime reads as current flowing down the conductor. uEnergized
// dims the wire to dead-grey when de-energized by a fault/isolation.
export const FlowMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor: new THREE.Color('#3a3a3d'),
    uFlowColor: new THREE.Color('#6fe0ff'),
    uEnergized: 1,
    uDirection: 1,
    uSpeed: 1.4,
    uIntensity: 0.7,
  },
  `varying vec2 vUv;
   void main() {
     vUv = uv;
     gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
   }`,
  `uniform float uTime;
   uniform vec3 uColor;
   uniform vec3 uFlowColor;
   uniform float uEnergized;
   uniform float uDirection;
   uniform float uSpeed;
   uniform float uIntensity;
   varying vec2 vUv;
   void main() {
     vec3 base = mix(vec3(0.12, 0.12, 0.13), uColor, 0.35 + 0.65 * uEnergized);
     float phase = fract(vUv.x * 5.0 - uTime * uSpeed * uDirection);
     float stripe = smoothstep(0.0, 0.16, phase) - smoothstep(0.3, 0.46, phase);
     stripe = clamp(stripe, 0.0, 1.0);
     vec3 glow = uFlowColor * stripe * uIntensity * uEnergized;
     gl_FragColor = vec4(base + glow, 1.0);
   }`,
)

extend({ FlowMaterial })
