import { useState, useCallback, useMemo } from 'react';
import { allEquipment, STATUS } from '../data/chillerPlantData';

const PART_TYPES = [
  [/-COMP$/, 'Compressor'],
  [/-EXV$/, 'Expansion Valve'],
  [/-REF$/, 'Refrigerant Circuit'],
  [/-FILL$/, 'Cooling Tower Fill'],
  [/-SPRAY$/, 'Spray Header Inlet'],
  [/-YS$/, 'Y-Strainer'],
  [/-NRV-\d+$/, 'Non-Return Valve'],
  [/-(PG|TG|LG)-\d+$|-L$/, 'Gauge'],
  [/-(GV|BV|MBV|MCV)-\d+$|-V\d+$/, 'Valve'],
];

// Parts that are modelled in 3D but have no data record of their own.
function describePart(id, equipment) {
  const parent = equipment.find((e) => e.id === id.split('-')[0]);
  const type = PART_TYPES.find(([pattern]) => pattern.test(id))?.[1] ?? 'Pipe';
  return {
    id,
    name: `${type} ${id}`,
    type,
    description: parent ? `${type} on ${parent.name} (${parent.id}).` : undefined,
  };
}

export function useChillerStore() {
  const [equipment, setEquipment] = useState(allEquipment);
  const [selectedId, setSelectedId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [showPipes, setShowPipes] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [showFlow, setShowFlow] = useState(true);
  // `request` changes on every press, so re-selecting the current view recentres it.
  const [view, setView] = useState({ mode: 'iso', request: 0 });
  const setViewMode = useCallback(
    (mode) => setView((prev) => ({ mode, request: prev.request + 1 })),
    []
  );
  const [flowMode, setFlowMode] = useState(false);
  const [activeFlowStep, setActiveFlowStep] = useState(0);

  const selected = useMemo(
    () =>
      selectedId
        ? equipment.find((e) => e.id === selectedId) ?? describePart(selectedId, equipment)
        : null,
    [equipment, selectedId]
  );

  const toggleStatus = useCallback((id) => {
    setEquipment((prev) =>
      prev.map((e) => {
        if (e.id !== id) return e;

        const next =
          e.status === STATUS.WORKING
            ? STATUS.STANDBY
            : e.status === STATUS.STANDBY
            ? STATUS.FAULT
            : STATUS.WORKING;

        return { ...e, status: next };
      })
    );
  }, []);

  const stats = useMemo(() => {
    const isWorking = (id) =>
      equipment.find((e) => e.id === id)?.status === STATUS.WORKING;

    const workingChillers = equipment.filter(
      (e) => e.equipType === 'Chiller' && e.status === STATUS.WORKING
    ).length;

    const workingCT = equipment.filter(
      (e) => e.equipType === 'CoolingTower' && e.status === STATUS.WORKING
    ).length;

    const workingPumps = equipment.filter(
      (e) => e.equipType === 'Pump' && e.status === STATUS.WORKING
    ).length;

    const totalCapacity = workingChillers * 475;

    return {
      workingChillers,
      workingCT,
      workingPumps,
      totalCapacity,
      chillersOnline: ['CH01', 'CH02', 'CH03'].filter(isWorking).length,
      coolingTowersOnline: ['CT01', 'CT02', 'CT03'].filter(isWorking).length,
      pumpsRunning: [
        'PCHWP01',
        'PCHWP02',
        'PCHWP03',
        'SCHWP01',
        'SCHWP02',
        'SCHWP03',
        'SCHWP04',
        'CDWP01',
        'CDWP02',
        'CDWP03',
      ].filter(isWorking).length,
      coolingCapacity: ['CH01', 'CH02', 'CH03'].filter(isWorking).length * 475,
    };
  }, [equipment]);

  return {
    equipment,
    setEquipment,
    selectedId,
    setSelectedId,
    hoveredId,
    setHoveredId,
    showPipes,
    setShowPipes,
    showLabels,
    setShowLabels,
    showFlow,
    setShowFlow,
    viewMode: view.mode,
    viewRequest: view.request,
    setViewMode,
    flowMode,
    setFlowMode,
    activeFlowStep,
    setActiveFlowStep,
    selected,
    toggleStatus,
    stats,
  };
}