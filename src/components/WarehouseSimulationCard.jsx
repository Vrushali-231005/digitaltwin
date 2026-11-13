
// import { useState } from 'react';
// import { Play, Pause } from 'lucide-react';
// import SimulationScene from './SimulationScene';

// export default function WarehouseSimulationCard() {
//     const [isPlaying, setIsPlaying] = useState(true);

//     return (
//         <div className="relative w-full h-[420px] sm:h-[520px] lg:h-[600px] rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl">

//             {/* 3D Warehouse */}
//             <div className="absolute inset-0">
//                 <SimulationScene playing={isPlaying} />
//             </div>

//             {/* Center Play / Pause */}
//             <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
//                 <button
//                     type="button"
//                     onClick={() => setIsPlaying((prev) => !prev)}
//                     aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
//                     className="pointer-events-auto w-16 h-16 rounded-full border border-white/40 bg-slate-950/65 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-600 transition-all duration-300 hover:scale-110 shadow-lg"
//                 >
//                     {isPlaying ? (
//                         <Pause size={25} />
//                     ) : (
//                         <Play size={25} className="translate-x-0.5" />
//                     )}
//                 </button>
//             </div>

//             {/* Camera Instructions */}
//             <div className="absolute bottom-5 right-5 z-10 pointer-events-none">
//                 <p className="text-[10px] text-slate-700 bg-white/85 backdrop-blur-md px-3 py-2 rounded-lg">
//                     DRAG TO ROTATE · SCROLL TO ZOOM
//                 </p>
//             </div>

//         </div>
//     );
// }
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';


const SimulationScene = lazy(() => import('./SimulationScene'));

export default function WarehouseSimulationCard() {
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
            { rootMargin: '300px' }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={containerRef}
            className="relative w-full h-[420px] sm:h-[520px] lg:h-[600px] rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl"
        >

            {/* 3D Warehouse */}
            <div className="absolute inset-0">
                {shouldLoad && (
                    <Suspense
                        fallback={
                            <div className="w-full h-full bg-slate-200 animate-pulse" />
                        }
                    >
                        <SimulationScene playing={isPlaying} />
                    </Suspense>
                )}
            </div>

            {/* Center Play / Pause */}
            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
                    className="pointer-events-auto w-16 h-16 rounded-full border border-white/40 bg-slate-950/65 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-600 transition-all duration-300 hover:scale-110 shadow-lg"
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