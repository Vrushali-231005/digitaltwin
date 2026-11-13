
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
    OrbitControls,
    Html,
    ContactShadows,
} from '@react-three/drei';

import Shell from './warehouse/Shell';
import Racking from './warehouse/Racking';
import ContainerYard from './warehouse/ContainerYard';
import CityEnvironment from './environment/CityEnvironment';

import Worker from './actors/Worker';
import Forklift from './actors/Forklift';
import Excavator from './actors/Excavator';

import {
    WORKER_PATHS,
    FORKLIFT_PATHS,
    EXCAVATOR_POSITION,
} from '../data/layout';

function Loader() {
    return (
        <Html center>
            <div className="loading-badge">
                Loading 3D Warehouse...
            </div>
        </Html>
    );
}

export default function SimulationScene({ playing = true }) {
    return (
        <Canvas
            shadows
            camera={{
                position: [95, 65, 105],
                fov: 42,
            }}
            dpr={[1, 1.5]}
        >
            <color attach="background" args={['#aac4dc']} />
            <fog attach="fog" args={['#aac4dc', 110, 300]} />

            <ambientLight intensity={0.4} />

            <hemisphereLight
                args={['#cfe6ff', '#3a3f2e', 0.45]}
            />

            <directionalLight
                position={[70, 70, 30]}
                intensity={1.6}
                castShadow
                shadow-mapSize={[1024, 1024]}
                shadow-camera-left={-75}
                shadow-camera-right={75}
                shadow-camera-top={65}
                shadow-camera-bottom={-65}
            />

            <Suspense fallback={<Loader />}>
                <CityEnvironment />

                <Shell fireActive={false} />

                <Racking />
                <ContainerYard />

                {WORKER_PATHS.map((path, i) => (
                    <Worker
                        key={i}
                        path={path}
                        speed={0.65 + i * 0.08}
                        playing={playing}
                        model={
                            i === 0
                                ? '/models/rp_nathan_animated_003_walking.fbx'
                                : undefined
                        }
                    />
                ))}

                {FORKLIFT_PATHS.map((path, i) => (
                    <Forklift
                        key={i}
                        path={path}
                        speed={1.6 + i * 0.2}
                        playing={playing}
                    />
                ))}

                <Excavator position={EXCAVATOR_POSITION} playing={playing} />

                <ContactShadows
                    position={[0, 0.01, 0]}
                    opacity={0.3}
                    scale={160}
                    blur={2}
                    far={20}
                />
            </Suspense>

            <OrbitControls
                makeDefault
                target={[0, 3, 0]}
                minDistance={6}
                maxDistance={260}
                maxPolarAngle={Math.PI / 2.05}
                enableDamping
                dampingFactor={0.08}
            />
        </Canvas>
    );
}
