export const PIPE = {
  CHWS: '#2563eb',
  CHWR: '#dc2626',
  CWS: '#16a34a',
  CWR: '#d946ef',
  BYPASS: '#f59e0b',
};

export const STATUS = {
  WORKING: 'Working',
  STANDBY: 'Standby',
  FAULT: 'Fault',
};

export const plant = {
  chillers: [
    {
      id: 'CH01',
      type: 'Chiller',
      name: 'Chiller 1',
      capacity: 475,
      status: STATUS.WORKING,
      position: [-8, 1, 0],
      chwIn:  [-10.2, 0.4, 1.2],
      chwOut: [-5.8,  0.8, 1.2],
      cwIn:   [-10.2, 1.4,-1.2],
      cwOut:  [-5.8,  1.4,-1.2],
      description: 'Receives warm return chilled water at evaporator and rejects absorbed building heat to the condenser-water loop.',
    },
    {
      id: 'CH02',
      type: 'Chiller',
      name: 'Chiller 2',
      capacity: 475,
      status: STATUS.WORKING,
      position: [0, 1, 0],
      chwIn:  [-2.2, 0.4, 1.2],
      chwOut: [ 2.2, 0.8, 1.2],
      cwIn:   [-2.2, 1.4,-1.2],
      cwOut:  [ 2.2, 1.4,-1.2],
      description: 'Parallel duty chiller sharing plant load with CH01.',
    },
    {
      id: 'CH03',
      type: 'Chiller',
      name: 'Chiller 3',
      capacity: 475,
      status: STATUS.STANDBY,
      position: [8, 1, 0],
      chwIn:  [5.8,  0.4, 1.2],
      chwOut: [10.2, 0.8, 1.2],
      cwIn:   [5.8,  1.4,-1.2],
      cwOut:  [10.2, 1.4,-1.2],
      description: 'Standby/redundant chiller available for peak load or maintenance rotation.',
    },
  ],

  towers: [
    {
      id: 'CT01',
      type: 'CoolingTower',
      name: 'Cooling Tower 1',
      status: STATUS.WORKING,
      position: [-10, 10, -12],
      cwHotIn:  [-10, 8.2, -10.4],
      cwColdOut:[-10, 8.2, -13.6],
      description: 'Rejects condenser heat to atmosphere through evaporative cooling.',
    },
    {
      id: 'CT02',
      type: 'CoolingTower',
      name: 'Cooling Tower 2',
      status: STATUS.WORKING,
      position: [0, 10, -12],
      cwHotIn:  [0, 8.2, -10.4],
      cwColdOut:[0, 8.2, -13.6],
      description: 'Parallel tower sharing condenser-water heat rejection.',
    },
    {
      id: 'CT03',
      type: 'CoolingTower',
      name: 'Cooling Tower 3',
      status: STATUS.STANDBY,
      position: [10, 10, -12],
      cwHotIn:  [10, 8.2, -10.4],
      cwColdOut:[10, 8.2, -13.6],
      description: 'Standby tower for redundancy and seasonal optimization.',
    },
  ],

  condenserPumps: [
    { id: 'CDWP01', type: 'Pump', name: 'Condenser Pump 1', status: STATUS.WORKING, position: [-10, 0.5, -6] },
    { id: 'CDWP02', type: 'Pump', name: 'Condenser Pump 2', status: STATUS.WORKING, position: [0, 0.5, -6] },
    { id: 'CDWP03', type: 'Pump', name: 'Condenser Pump 3', status: STATUS.STANDBY, position: [10, 0.5, -6] },
  ],

  primaryPumps: [
    { id: 'PCHWP01', type: 'Pump', name: 'Primary CHW Pump 1', status: STATUS.WORKING, position: [-10, 0.5, 5] },
    { id: 'PCHWP02', type: 'Pump', name: 'Primary CHW Pump 2', status: STATUS.WORKING, position: [0, 0.5, 5] },
    { id: 'PCHWP03', type: 'Pump', name: 'Primary CHW Pump 3', status: STATUS.STANDBY, position: [10, 0.5, 5] },
  ],

  secondaryPumps: [
    { id: 'SCHWP01', type: 'Pump', name: 'Secondary CHW Pump 1', status: STATUS.WORKING, position: [-6, 0.5, 13] },
    { id: 'SCHWP02', type: 'Pump', name: 'Secondary CHW Pump 2', status: STATUS.WORKING, position: [-2, 0.5, 13] },
    { id: 'SCHWP03', type: 'Pump', name: 'Secondary CHW Pump 3', status: STATUS.WORKING, position: [2, 0.5, 13] },
    { id: 'SCHWP04', type: 'Pump', name: 'Secondary CHW Pump 4', status: STATUS.STANDBY, position: [6, 0.5, 13] },
  ],

  loads: [
    { id: 'AHU01', type: 'AHU', name: 'Air Handling Unit 1', position: [-14, 2, 22], description: 'Load coil removes heat from supply air using chilled water.' },
    { id: 'AHU02', type: 'AHU', name: 'Air Handling Unit 2', position: [-5, 2, 22],  description: 'Building cooling load branch 2.' },
    { id: 'AHU03', type: 'AHU', name: 'Air Handling Unit 3', position: [5, 2, 22],   description: 'Building cooling load branch 3.' },
    { id: 'AHU04', type: 'AHU', name: 'Air Handling Unit 4', position: [14, 2, 22],  description: 'Building cooling load branch 4.' },
  ],

  ancillaries: {
    decoupler: {
      id: 'DEC01',
      name: 'Decoupler / Common Pipe',
      from: [-1, 0.5, 10],
      to:   [ 1, 0.05, 10],
      description: 'Hydraulically separates primary and secondary chilled-water circuits and absorbs flow mismatch.',
    },
    expansionTank: {
      id: 'ET01',
      name: 'Expansion Tank',
      position: [16, 2.5, 10],
      description: 'Absorbs chilled-water volume change and stabilizes system pressure.',
    },
    airSeparator: {
      id: 'AS01',
      name: 'Air Separator',
      position: [12, 1.4, 10],
      description: 'Removes entrained air from the chilled-water loop.',
    },
  },
};

export const plantDescriptions = [
  {
    id: 'flow-1',
    title: 'Building Return to Chillers',
    text: 'Warm return chilled water from AHUs and other loads comes back to the return header and is routed toward the evaporator side of the active chillers.',
  },
  {
    id: 'flow-2',
    title: 'Chiller Cooling Process',
    text: 'Inside the evaporator, refrigerant absorbs heat from the return water, lowering its temperature before it leaves the chiller as chilled-water supply.',
  },
  {
    id: 'flow-3',
    title: 'Primary vs Secondary Flow',
    text: 'Primary pumps maintain chiller evaporator flow while secondary pumps vary to meet building demand. The decoupler absorbs the difference.',
  },
  {
    id: 'flow-4',
    title: 'Condenser Heat Rejection',
    text: 'Heat removed from the building is transferred inside the chiller condenser to condenser water, which then flows to the cooling towers.',
  },
  {
    id: 'flow-5',
    title: 'Cooling Tower Rejection',
    text: 'Cooling towers reject the absorbed heat to atmosphere through evaporation and fan-induced airflow, returning colder condenser water to the plant.',
  },
];