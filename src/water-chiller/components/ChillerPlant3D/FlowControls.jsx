import { useEffect, useState } from 'react';
import { plantFlowSteps } from '../../data/plantFlowSteps';

export default function FlowControls({
  flowMode,
  setFlowMode,
  activeFlowStep,
  setActiveFlowStep,
  embedded = false,
}) {
  const [autoPlay, setAutoPlay] = useState(true);

  // While the guided flow is on, walk the whole loop hands-free.
  useEffect(() => {
    if (!flowMode || !autoPlay) return undefined;
    const timer = setTimeout(
      () => setActiveFlowStep((prev) => (prev + 1) % plantFlowSteps.length),
      8000
    );
    return () => clearTimeout(timer);
  }, [flowMode, autoPlay, activeFlowStep, setActiveFlowStep]);

  const nextStep = () => {
    setFlowMode(true);
    setActiveFlowStep((prev) => (prev + 1) % plantFlowSteps.length);
  };

  const prevStep = () => {
    setFlowMode(true);
    setActiveFlowStep((prev) => (prev - 1 + plantFlowSteps.length) % plantFlowSteps.length);
  };

  const resetFlow = () => {
    setFlowMode(false);
    setActiveFlowStep(0);
  };

  const current = plantFlowSteps[activeFlowStep];

  return (
    <div
      className={
        embedded
          ? 'w-full rounded-2xl border border-slate-200 bg-slate-50/70'
          : 'w-[420px] overflow-hidden rounded-2xl border border-slate-300 bg-white/96 shadow-2xl backdrop-blur-xl'
      }
    >
      <div className="border-b border-slate-200 px-4 py-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-600">
              Guided Plant Flow
            </p>
            <h3 className="mt-1 text-base font-bold text-slate-800">
              {current.title}
            </h3>
          </div>

          <button
            onClick={() => setFlowMode((prev) => !prev)}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition
              ${flowMode
                ? 'border-sky-300 bg-sky-50 text-sky-700'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
          >
            {flowMode ? 'Flow ON' : 'Start'}
          </button>
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="mb-4 flex items-center gap-2">
          {plantFlowSteps.map((step, index) => (
            <button
              key={step.title}
              onClick={() => {
                setFlowMode(true);
                setActiveFlowStep(index);
              }}
              className={`h-2 flex-1 rounded-full transition
                ${index === activeFlowStep ? 'bg-sky-500' : 'bg-slate-200 hover:bg-slate-300'}`}
              aria-label={`Go to step ${index + 1}`}
            />
          ))}
        </div>

        <label className="mb-3 flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-600">
          <input
            type="checkbox"
            checked={autoPlay}
            onChange={(event) => setAutoPlay(event.target.checked)}
            className="accent-sky-600"
          />
          Play all steps automatically
        </label>

        <div className="mb-2 text-xs font-mono font-semibold text-sky-700">
          {current.metric}
        </div>

        <p className="text-sm leading-6 text-slate-700">
          {current.description}
        </p>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Process Summary
          </p>
          <ul className="mt-2 space-y-2 text-sm leading-5 text-slate-700">
            <li>• Chilled Water Loop: 12°C return water is cooled to about 7°C through the evaporator.</li>
            <li>• Refrigerant Loop: compressor, condenser and expansion valve move heat inside the chiller.</li>
            <li>• Condenser Water Loop: about 35°C hot water is cooled to around 29°C at the cooling tower.</li>
          </ul>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={prevStep}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Previous
          </button>

          <button
            onClick={nextStep}
            className="rounded-xl border border-sky-300 bg-sky-50 px-4 py-2 text-xs font-semibold text-sky-700 transition hover:bg-sky-100"
          >
            Next
          </button>

          <button
            onClick={resetFlow}
            className="ml-auto rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}