export default function ControlBar({
  viewMode, setViewMode,
  showPipes, setShowPipes,
  showLabels, setShowLabels,
  showFlow, setShowFlow,
  flowMode, setFlowMode,
  leftInset = 0,
}) {
  const views = [
    { id:'iso',   label:'3D Iso'  },
    { id:'top',   label:'Top'     },
    { id:'front', label:'Front'   },
    { id:'inside', label:'Inside' },
    { id:'pump',  label:'Pumps'   },
    { id:'ct',    label:'Towers'  },
  ];
  return (
    <div style={{ left: `calc(50% + ${leftInset / 2}px)` }}
         className="absolute bottom-4 -translate-x-1/2 z-20
                    flex items-center gap-1 bg-slate-900/95 backdrop-blur-sm
                    border border-slate-700/60 rounded-xl px-2 py-1.5 shadow-xl">
      {/* View presets */}
      <div className="flex items-center gap-1 pr-2 border-r border-slate-700/60">
        {views.map(v => (
          <button key={v.id}
            onClick={() => { setFlowMode(false); setViewMode(v.id); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all
              ${!flowMode && viewMode === v.id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
          >{v.label}</button>
        ))}
      </div>

      {/* Toggles */}
      <div className="flex items-center gap-1 pl-1">
        {[
          { label:'Flow',   active:showFlow,   toggle:()=>setShowFlow(f=>!f)   },
          { label:'Pipes',  active:showPipes,  toggle:()=>setShowPipes(p=>!p)  },
          { label:'Labels', active:showLabels, toggle:()=>setShowLabels(l=>!l) },
        ].map(t => (
          <button key={t.label}
            onClick={t.toggle}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all
              ${t.active
                ? 'bg-teal-600/30 text-teal-300 border border-teal-500/30'
                : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}
          >{t.label}</button>
        ))}
      </div>
    </div>
  );
}