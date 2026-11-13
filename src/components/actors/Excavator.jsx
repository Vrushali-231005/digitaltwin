import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { metalTexture, cardboardTexture } from '../../utils/textures';

function Track({ side }) {
  return (
    <group position={[side * 0.85, 0.35, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.5, 2.6]} />
        <meshStandardMaterial color="#15181c" roughness={0.9} metalness={0.2} />
      </mesh>
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh key={i} position={[0, -0.25, -1.1 + i * 0.37]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.52, 12]} />
          <meshStandardMaterial color="#0f1114" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

export default function Excavator({ position = [26, 0, -10], rotationDeg = -20, playing = true }) {
  const turretRef = useRef();
  const boomRef = useRef();
  const stickRef = useRef();
  const grappleRef = useRef();
  const boxRef = useRef();

  const bodyMat = useMemo(() => metalTexture('#e8a812', [1, 1]), []);
  const boxTex = useMemo(() => cardboardTexture(9), []);

  useFrame((state) => {
    if (!playing) return;
    const t = state.clock.getElapsedTime();
    const cycle = t % 8;

    if (turretRef.current) {
      const swing = Math.sin((cycle / 8) * Math.PI * 2) * 0.7;
      turretRef.current.rotation.y = swing;
    }
    if (boomRef.current) {
      boomRef.current.rotation.x = -0.5 + Math.sin(t * 0.5) * 0.08;
    }
    if (stickRef.current) {
      const grab = cycle < 2 || (cycle > 4 && cycle < 6);
      stickRef.current.rotation.x = grab ? 0.9 : 0.4;
    }
    if (grappleRef.current) {
      grappleRef.current.rotation.x = Math.sin(t * 2) * 0.1;
    }
    if (boxRef.current) {
      const lifted = cycle > 1.5 && cycle < 6.5;
      boxRef.current.visible = lifted;
    }
  });

  return (
    <group position={position} rotation={[0, (rotationDeg * Math.PI) / 180, 0]}>
      {/* undercarriage */}
      <Track side={1} />
      <Track side={-1} />
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[1.9, 0.25, 2.1]} />
        <meshStandardMaterial color="#1c1f24" roughness={0.6} metalness={0.4} />
      </mesh>

      {/* turret */}
      <group ref={turretRef} position={[0, 0.7, 0]}>
        <mesh position={[0, 0.35, -0.1]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.7, 2.0]} />
          <meshStandardMaterial map={bodyMat} roughness={0.5} metalness={0.4} />
        </mesh>
        {/* counterweight */}
        <mesh position={[0, 0.45, -1.0]} castShadow>
          <boxGeometry args={[1.5, 0.6, 0.4]} />
          <meshStandardMaterial color="#15181c" roughness={0.7} />
        </mesh>
        {/* cab */}
        <group position={[0.55, 0.75, 0.5]}>
          <mesh castShadow>
            <boxGeometry args={[0.85, 0.85, 0.85]} />
            <meshStandardMaterial map={bodyMat} roughness={0.4} metalness={0.3} />
          </mesh>
          <mesh position={[0.15, 0.05, 0.44]}>
            <boxGeometry args={[0.55, 0.55, 0.02]} />
            <meshStandardMaterial color="#7fb8d9" transparent opacity={0.55} roughness={0.1} />
          </mesh>
        </group>

        {/* boom */}
        <group ref={boomRef} position={[0, 0.75, 0.85]} rotation={[-0.5, 0, 0]}>
          <mesh position={[0, 0, 1.1]} castShadow>
            <boxGeometry args={[0.32, 0.4, 2.3]} />
            <meshStandardMaterial map={bodyMat} roughness={0.5} metalness={0.4} />
          </mesh>

          {/* stick */}
          <group ref={stickRef} position={[0, 0, 2.2]} rotation={[0.4, 0, 0]}>
            <mesh position={[0, 0, 0.9]} castShadow>
              <boxGeometry args={[0.24, 0.28, 1.8]} />
              <meshStandardMaterial map={bodyMat} roughness={0.5} metalness={0.4} />
            </mesh>

            {/* grapple */}
            <group ref={grappleRef} position={[0, -0.1, 1.75]}>
              <mesh castShadow>
                <boxGeometry args={[0.4, 0.3, 0.3]} />
                <meshStandardMaterial color="#2b2f36" roughness={0.5} metalness={0.6} />
              </mesh>
              {[-0.18, 0.18].map((x) =>
                [-0.12, 0.12].map((z) => (
                  <mesh key={`${x}-${z}`} position={[x, -0.3, z]} rotation={[0.5, 0, 0]} castShadow>
                    <boxGeometry args={[0.06, 0.5, 0.06]} />
                    <meshStandardMaterial color="#111417" roughness={0.5} metalness={0.7} />
                  </mesh>
                ))
              )}
              {/* carried crate */}
              <mesh ref={boxRef} position={[0, -0.65, 0]} castShadow>
                <boxGeometry args={[0.6, 0.5, 0.6]} />
                <meshStandardMaterial map={boxTex} roughness={0.85} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
