import { useState } from "react";
import SystemsPanel from "./SystemsPanel";
import SimulationCenter from "./SimulationCenter";
import AlarmBanner from "./AlarmBanner";
import { useSimStore } from "../twin/sim/simStore";

export default function HUD() {
  const [systemsOpen, setSystemsOpen] = useState(false);
  const [simOpen, setSimOpen] = useState(false);

  const metrics = useSimStore((s) => s.metrics);
  const camMode = useSimStore((s) => s.camMode);
  const setCamMode = useSimStore((s) => s.setCamMode);
  const activeScenarioId = useSimStore((s) => s.activeScenarioId);
  const scenarioLabel = useSimStore((s) => s.scenarioLabel);

  const freqOk = Math.abs(metrics.frequency - 50) < 0.3;

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-10 select-none font-sans text-white">
        <div className="absolute top-5 left-5 flex items-center gap-3 rounded-xl border border-white/15 bg-black/40 px-4 py-3 backdrop-blur-md shadow-lg">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-amber-400 to-orange-600 font-bold text-black">
            C
          </div>
          <div>
            <div className="text-sm font-semibold tracking-wide">
              CAMEX 3D Twin
            </div>
            <div className="text-[11px] text-white/60">
              Generation &middot; Switchyard &middot; Distribution
            </div>
          </div>
          
          <button
            onClick={() => setSimOpen((v) => !v)}
            className="pointer-events-auto ml-2 rounded-lg border border-sky-400/40 bg-sky-400/20 px-3 py-1.5 text-xs font-medium hover:bg-sky-400/30 "
          >
            {activeScenarioId
              ? `▶ ${scenarioLabel}`
              : simOpen
                ? "Close simulation"
                : "Simulation Center"}
          </button>
          <button
            onClick={() => setSystemsOpen((v) => !v)}
            className="pointer-events-auto rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium hover:bg-white/20"
          >
            {systemsOpen ? "Close directory" : "Systems directory"}
          </button>
        </div>

        <div className="absolute top-5 right-5 w-56 rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-[11px] backdrop-blur-md shadow-lg">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold">
            <span
              className={`h-2 w-2 rounded-full ${freqOk ? "bg-emerald-400 shadow-[0_0_6px_2px_rgba(52,211,153,0.7)]" : "bg-amber-400 shadow-[0_0_6px_2px_rgba(245,166,35,0.7)]"}`}
            />
            {freqOk ? "Grid Online" : "Grid Under Stress"}
          </div>
          <div className="space-y-1 text-white/70">
            <div className="flex justify-between">
              <span>Frequency</span>
              <span className="text-white">
                {metrics.frequency.toFixed(2)} Hz
              </span>
            </div>
            <div className="flex justify-between">
              <span>Voltage</span>
              <span className="text-white">
                {metrics.voltage.toFixed(3)} pu
              </span>
            </div>
            <div className="flex justify-between">
              <span>Generation</span>
              <span className="text-white">
                {metrics.totalGeneration.toFixed(1)} MW
              </span>
            </div>
            <div className="flex justify-between">
              <span>Load</span>
              <span className="text-white">
                {metrics.totalLoad.toFixed(1)} MW
              </span>
            </div>
          </div>
        </div>

        {camMode === "walk" ? (
          <div className="pointer-events-auto absolute bottom-5 left-5 flex items-center gap-3 rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-[11px] text-white/70 backdrop-blur-md shadow-lg">
            <span>
              Click to look around &middot; WASD to walk &middot; Shift to jog
              &middot; Esc to release mouse
            </span>
            <button
              onClick={() => setCamMode("orbit")}
              className="rounded-lg bg-white/10 px-2 py-1 font-medium text-white hover:bg-white/20"
            >
              Exit walk mode
            </button>
          </div>
        ) : (
          <div className="absolute bottom-5 left-5 rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-[11px] text-white/70 backdrop-blur-md shadow-lg">
            Drag to orbit &middot; Scroll to zoom &middot; Right-drag to pan
            &middot; Click any component to inspect it
          </div>
        )}
      </div>

      <AlarmBanner />
      <SystemsPanel open={systemsOpen} onClose={() => setSystemsOpen(false)} />
      <SimulationCenter open={simOpen} onClose={() => setSimOpen(false)} />
    </>
  );
}
