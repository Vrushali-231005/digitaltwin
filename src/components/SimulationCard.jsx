import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';

const PausableScene = lazy(() => import('./PausableScene'));

// Add each new 3D model here: one entry.
// external: true  -> a copied project that doesn't accept a "playing" prop
const SCENES = {
    warehouse: { Scene: lazy(() => import('./SimulationScene')) },
    'electric-grid': { Scene: lazy(() => import('../powergrid/App')), external: true },
    'water-chiller': { Scene: lazy(() => import('../water-chiller/App')), external: true },
};

export default function SimulationCard({ type }) {
    const { Scene, external } = SCENES[type];
    const containerRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [shouldLoad, setShouldLoad] = useState(false);

    useEffect(() => {
        const node = containerRef.current;
        if (!node) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldLoad(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '500px' }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={containerRef}
            className="group/sim relative w-full h-[420px] sm:h-[520px] lg:h-[600px] rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl"
        >
            {/* 3D Scene */}
            <div className="absolute inset-0">
                {shouldLoad && (
                    <Suspense
                        fallback={
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-slate-600 text-sm">Loading 3D simulation...</div>
                            </div>
                        }
                    >
                        {external ? (
                            <PausableScene playing={isPlaying}>
                                <Scene />
                            </PausableScene>
                        ) : (
                            <Scene playing={isPlaying} />
                        )}
                    </Suspense>
                )}
            </div>

            {/* Center Play / Pause: hidden while playing, shown on hover, keyboard focus,
                when paused, and always on touch screens */}
            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                <button
                    type="button"
                    onClick={(e) => {
                        setIsPlaying((prev) => !prev);
                        if (e.detail > 0) e.currentTarget.blur(); // mouse/touch click only
                    }}
                    aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
                    className={`pointer-events-auto w-16 h-16 rounded-full border border-white/40 bg-slate-950/65 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-600 transition-all duration-300 hover:scale-110 shadow-lg ${isPlaying
                            ? '[@media(hover:hover)]:opacity-0 group-hover/sim:!opacity-100 focus-visible:!opacity-100'
                            : 'opacity-100'
                        }`}
                >
                    {isPlaying ? (
                        <Pause size={25} />
                    ) : (
                        <Play size={25} className="translate-x-0.5" />
                    )}
                </button>
            </div>

            {/* Camera Instructions */}
            <div className="absolute bottom-5 right-5 z-10 pointer-events-none">
                <p className="text-[10px] text-slate-700 bg-white/85 backdrop-blur-md px-3 py-2 rounded-lg">
                    DRAG TO ROTATE · SCROLL TO ZOOM
                </p>
            </div>
        </div>
    );
}