import { useTwinStore } from '../twin/store'
import { getCatalogEntry } from '../twin/data/componentCatalog'

const CATEGORY_COLORS = {
  Generation: 'from-amber-400 to-orange-600',
  Switchyard: 'from-sky-400 to-blue-600',
  Protection: 'from-rose-400 to-red-600',
  Transmission: 'from-slate-400 to-slate-600',
  'Power Electronics': 'from-fuchsia-400 to-purple-600',
  Distribution: 'from-emerald-400 to-teal-600',
  Load: 'from-lime-400 to-green-600',
  Metering: 'from-cyan-400 to-sky-600',
  Facility: 'from-stone-400 to-stone-600',
  Communication: 'from-indigo-400 to-violet-600',
  'Grid Operations': 'from-yellow-400 to-amber-600',
  'Software & Systems': 'from-teal-400 to-cyan-600',
}

export default function InfoPanel() {
  const selectedCatalogId = useTwinStore((s) => s.selectedCatalogId)
  const selectedLabel = useTwinStore((s) => s.selectedLabel)
  const close = useTwinStore((s) => s.close)

  const entry = selectedCatalogId ? getCatalogEntry(selectedCatalogId) : null
  const open = !!entry

  return (
    <div
      className={`pointer-events-none fixed inset-y-0 right-0 z-20 flex w-full max-w-sm items-center p-4 transition-transform duration-300 ${
        open ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {entry && (
        <div className="pointer-events-auto max-h-[85vh] w-full overflow-y-auto rounded-2xl border border-white/15 bg-black/70 text-white shadow-2xl backdrop-blur-md">
          <div className={`rounded-t-2xl bg-linear-to-r ${CATEGORY_COLORS[entry.category] ?? 'from-slate-400 to-slate-600'} px-5 py-4`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-black/60">{entry.category}</div>
                <div className="text-lg font-bold leading-tight text-black">{selectedLabel || entry.name}</div>
                {selectedLabel && selectedLabel !== entry.name && (
                  <div className="text-xs font-medium text-black/60">{entry.name}</div>
                )}
              </div>
              <button
                onClick={close}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/20 text-black hover:bg-black/30"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            {!entry.physical && (
              <div className="mt-2 inline-block rounded-full bg-black/20 px-2 py-0.5 text-[10px] font-medium text-black/70">
                Software / systems concept - no single physical shape
              </div>
            )}
          </div>

          <div className="space-y-4 px-5 py-4">
            <p className="text-sm leading-relaxed text-white/80">{entry.description}</p>

            {entry.specs && Object.keys(entry.specs).length > 0 && (
              <div>
                <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/40">Specifications</div>
                <div className="divide-y divide-white/10 rounded-lg border border-white/10">
                  {Object.entries(entry.specs).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 px-3 py-1.5 text-xs">
                      <span className="text-white/50">{k}</span>
                      <span className="text-right font-medium text-white">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
