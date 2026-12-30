import { COLORS } from "./scene/config";

const LOOPS = [
  { color: COLORS.CHWS, label: "Chilled supply", temp: "7°C" },
  { color: COLORS.CHWR, label: "Chilled return", temp: "12°C" },
  { color: COLORS.CDWS, label: "Condenser supply", temp: "29°C" },
  { color: COLORS.CDWR, label: "Condenser return", temp: "35°C" },
  { color: COLORS.REFRIG, label: "Refrigerant / decoupler", temp: "" },
];

export default function Legend() {
  return (
    <div className="pointer-events-none absolute hidden min-[1400px]:block bottom-4 right-4 z-20 rounded-xl border border-slate-700/60 bg-slate-900/90 px-3 py-2.5 shadow-xl">
      <ul className="space-y-1.5">
        {LOOPS.map((loop) => (
          <li key={loop.label} className="flex items-center gap-2 text-xs text-slate-300">
            <span className="h-1.5 w-5 shrink-0 rounded-full" style={{ background: loop.color }} />
            <span className="flex-1">{loop.label}</span>
            <span className="pl-3 font-mono text-slate-400">{loop.temp}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
