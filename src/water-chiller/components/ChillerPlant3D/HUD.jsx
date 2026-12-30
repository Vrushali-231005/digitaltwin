export default function HUD({ stats }) {
  const kpis = [
    { label: 'Chillers Online', value: stats.workingChillers, unit: '/3', color: 'text-blue-400'  },
    { label: 'Cooling Towers',  value: stats.workingCT,       unit: '/3', color: 'text-cyan-400'  },
    { label: 'Pumps Running',   value: stats.workingPumps,    unit: '/10',color: 'text-violet-400' },
    { label: 'Cooling Capacity',value: stats.totalCapacity,   unit: 'ton',color: 'text-green-400' },
  ];

  return (
    <div className="absolute top-4 left-4 right-80 flex gap-2 z-20">
      {kpis.map(k => (
        <div key={k.label}
          className="flex-1 bg-slate-900/90 backdrop-blur-sm border border-slate-700/60
                     rounded-lg px-3 py-2 flex items-center gap-2">
          <div>
            <p className={`text-lg font-bold font-mono tabular-nums ${k.color}`}>
              {k.value}<span className="text-xs text-slate-500 ml-0.5">{k.unit}</span>
            </p>
            <p className="text-xs text-slate-400 leading-none mt-0.5">{k.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}