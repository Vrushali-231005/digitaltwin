import { useMemo, useState } from 'react'
import { catalogList } from '../twin/data/componentCatalog'
import { useTwinStore } from '../twin/store'

export default function SystemsPanel({ open, onClose }) {
  const selectCatalogOnly = useTwinStore((s) => s.selectCatalogOnly)
  const [query, setQuery] = useState('')

  const grouped = useMemo(() => {
    const all = catalogList()
    const q = query.trim().toLowerCase()
    const filtered = q ? all.filter((e) => e.name.toLowerCase().includes(q) || e.category.toLowerCase().includes(q)) : all
    const byCategory = {}
    for (const e of filtered) {
      byCategory[e.category] ??= []
      byCategory[e.category].push(e)
    }
    return Object.entries(byCategory).sort((a, b) => a[0].localeCompare(b[0]))
  }, [query])

  if (!open) return null

  return (
    <div className="pointer-events-auto fixed inset-y-0 left-0 z-30 flex w-full max-w-sm flex-col border-r border-white/15 bg-black/80 text-white shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div>
          <div className="text-sm font-semibold">Systems &amp; Components Directory</div>
          <div className="text-[11px] text-white/50">{catalogList().length} items - click any to inspect</div>
        </div>
        <button onClick={onClose} className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close">
          ✕
        </button>
      </div>

      <div className="px-5 py-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search components…"
          className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-white/30"
        />
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-6">
        {grouped.map(([category, items]) => (
          <div key={category} className="mb-3">
            <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/40">{category}</div>
            <div className="space-y-0.5">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => selectCatalogOnly(item.id)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] hover:bg-white/10"
                >
                  <span>{item.name}</span>
                  {!item.physical && <span className="ml-2 shrink-0 text-[9px] uppercase text-white/30">software</span>}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
