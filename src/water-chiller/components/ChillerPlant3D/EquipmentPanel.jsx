export default function EquipmentPanel({
  equipment,
  onClose,
  onToggleStatus,
  flowMode,
  activeFlowStep,
}) {
  if (!equipment) return null;

  const statusTone = {
    Working: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    Standby: 'bg-amber-50 text-amber-700 ring-amber-200',
    Fault: 'bg-rose-50 text-rose-700 ring-rose-200',
  };

  const nextStatus =
    equipment.status === 'Working'
      ? 'Standby'
      : equipment.status === 'Standby'
      ? 'Fault'
      : 'Working';

  return (
    <div
      className="absolute right-6 top-4 z-30 w-[380px]
                 max-h-[calc(100vh-90px)] overflow-hidden
                 rounded-2xl border border-slate-200 bg-white/96
                 shadow-2xl backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-600">
            Equipment Information
          </p>
          <h3 className="mt-1 truncate text-base font-bold text-slate-800">
            {equipment.name || equipment.id}
          </h3>
          <p className="mt-1 text-xs font-medium text-slate-500">
            {equipment.type || 'Plant Component'}
          </p>
        </div>

        <button
          onClick={onClose}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2
                     text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          Close
        </button>
      </div>

      <div className="max-h-[calc(100vh-190px)] overflow-y-auto px-5 py-4">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {equipment.status ? (
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                statusTone[equipment.status] || 'bg-slate-100 text-slate-700 ring-slate-200'
              }`}
            >
              {equipment.status}
            </span>
          ) : null}

          {equipment.capacity ? (
            <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-sky-200">
              {equipment.capacity}
            </span>
          ) : null}

          {flowMode ? (
            <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 ring-1 ring-violet-200">
              Flow Step {activeFlowStep + 1}
            </span>
          ) : null}
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Description
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              {equipment.description || 'No description available for this component yet.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Equipment ID
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-800">
                {equipment.id || '-'}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Category
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-800">
                {equipment.type || '-'}
              </p>
            </div>
          </div>

          {equipment.metrics ? (
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Metrics
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {Object.entries(equipment.metrics).map(([key, value]) => (
                  <div key={key} className="rounded-lg bg-slate-50 px-3 py-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                      {key}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {String(value)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {equipment.status ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Status Control
              </p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Current: {equipment.status}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Cycle equipment status for demo/visual testing.
                  </p>
                </div>

                <button
                  onClick={() => onToggleStatus?.(equipment.id)}
                  className="rounded-xl border border-sky-300 bg-sky-50 px-4 py-2
                             text-xs font-semibold text-sky-700 transition hover:bg-sky-100"
                >
                  Set {nextStatus}
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}