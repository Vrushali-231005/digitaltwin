import { useEffect, useRef } from 'react';
import { _roots } from '@react-three/fiber';

export default function PausableScene({ playing = true, children }) {
    const wrapperRef = useRef(null);

    // Pause/play without editing the copied project.
    // 'demand' freezes the animation loop but still redraws while you rotate or zoom.
    useEffect(() => {
        const mode = playing ? 'always' : 'demand';
        const unsubscribers = new Map();

        const attach = () => {
            wrapperRef.current?.querySelectorAll('canvas').forEach((canvas) => {
                const store = _roots.get(canvas)?.store;
                if (!store || unsubscribers.has(canvas)) return;

                const apply = () => {
                    const state = store.getState();
                    if (state.frameloop !== mode) state.setFrameloop(mode);
                };

                // Re-apply if a <Canvas> re-render resets the frameloop.
                unsubscribers.set(canvas, store.subscribe(apply));
                apply();
            });
        };

        attach();
        const timer = setInterval(attach, 200); // canvas may mount a bit later

        return () => {
            clearInterval(timer);
            unsubscribers.forEach((unsubscribe) => unsubscribe());
        };
    }, [playing]);

    return (
        // transform-gpu keeps any "fixed" HUD panels inside the card
        <div
            ref={wrapperRef}
            className="relative w-full h-full overflow-hidden transform-gpu [&_.h-screen]:!h-full [&_.w-screen]:!w-full [&_.min-h-screen]:!min-h-full"
        >
            {children}
        </div>
    );
}