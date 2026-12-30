// src/data/chillerPlantData.js

export const STATUS = {
  WORKING: 'Working',
  STANDBY: 'Standby',
  FAULT: 'Fault',
};

function createPipe(id, name, description, metrics = {}, status = STATUS.WORKING, capacity = 'Pipe Section') {
  return {
    id,
    name,
    equipType: 'Pipe',
    type: 'Pipe',
    status,
    capacity,
    description,
    metrics,
  };
}

function createValve(id, name, description, metrics = {}, status = STATUS.WORKING) {
  return {
    id,
    name,
    equipType: 'Valve',
    type: 'Valve',
    status,
    capacity: 'Valve Assembly',
    description,
    metrics,
  };
}

function createEquipment(id, name, equipType, description, metrics = {}, status = STATUS.WORKING, capacity = null) {
  return {
    id,
    name,
    equipType,
    type: equipType,
    status,
    capacity,
    description,
    metrics,
  };
}

const staticEquipment = [
  createPipe(
    'CHWS-H',
    'Main Chilled Water Supply Header',
    'This is the main chilled water supply header. It carries cold water from the chiller evaporator side toward the secondary distribution network, AHUs, and FCUs.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Chilled Water',
      direction: 'Plant to Building',
      temperature: 'Approx. 7°C / 45°F',
      function: 'Supplies chilled water to building loads',
      insulation: 'Yes',
    },
    STATUS.WORKING,
    '305 mm CHWS'
  ),
  createPipe(
    'CHWR-H',
    'Main Chilled Water Return Header',
    'This is the main chilled water return header. It collects warm return water from AHUs and FCUs and routes it back toward the chiller evaporator side for recooling.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Chilled Water',
      direction: 'Building to Plant',
      temperature: 'Approx. 12°C / 54°F',
      function: 'Returns absorbed building heat to chillers',
      insulation: 'Yes',
    },
    STATUS.WORKING,
    '305 mm CHWR'
  ),
  createPipe(
    'BLDG-CHWS',
    'Building CHW Supply Distribution Header',
    'This building-side distribution header sends chilled water from the plant to downstream AHUs and FCUs across the building.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Chilled Water',
      direction: 'Distribution Outbound',
      temperature: 'Approx. 7°C',
      function: 'Feeds terminal cooling equipment',
      insulation: 'Yes',
    },
    STATUS.WORKING,
    '300 mm CHWS'
  ),
  createPipe(
    'BLDG-CHWR',
    'Building CHW Return Distribution Header',
    'This building-side return header gathers warmed chilled water from terminal units and routes it back toward the plant return side.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Chilled Water',
      direction: 'Distribution Return',
      temperature: 'Approx. 12°C',
      function: 'Collects return water from AHUs and FCUs',
      insulation: 'Yes',
    },
    STATUS.WORKING,
    '300 mm CHWR'
  ),
  createPipe(
    'CDWS-H',
    'Main Condenser Water Supply Header',
    'This condenser water supply header sends cooled condenser water from the cooling tower side toward the chiller condensers.',
    {
      loop: 'Condenser Water Loop',
      medium: 'Condenser Water',
      direction: 'Cooling Tower to Chiller',
      temperature: 'Approx. 29°C / 85°F',
      function: 'Supplies cool condenser water for heat pickup',
      insulation: 'Generally no',
    },
    STATUS.WORKING,
    '406 mm CDWS'
  ),
  createPipe(
    'CDWR-H',
    'Main Condenser Water Return Header',
    'This condenser water return header carries warmed condenser water away from the chillers back to the cooling towers for heat rejection.',
    {
      loop: 'Condenser Water Loop',
      medium: 'Condenser Water',
      direction: 'Chiller to Cooling Tower',
      temperature: 'Approx. 35°C / 95°F',
      function: 'Returns heat-laden condenser water to tower',
      insulation: 'Generally no',
    },
    STATUS.WORKING,
    '406 mm CDWR'
  ),
  createPipe(
    'DECOUPLER',
    'Primary-Secondary Decoupler Line',
    'The decoupler hydraulically separates the primary and secondary chilled water loops. It balances excess or deficit flow between generation and distribution sides.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Chilled Water',
      direction: 'Bi-directional',
      function: 'Hydraulic separation and flow balancing',
      temperature: 'Depends on load condition',
      insulation: 'Yes',
    },
    STATUS.WORKING,
    'Bypass Connection'
  ),

  createEquipment(
    'CH01',
    'Chiller 01',
    'Chiller',
    'Working duty chiller. It contains the evaporator, condenser, compressor and refrigerant circuit. It cools return chilled water and transfers absorbed heat into the condenser water loop.',
    {
      capacity: '475 ton',
      evaporatorFlow: '1140 GPM',
      condenserFlow: '1800 GPM',
      ewte: '55°F',
      lwte: '45°F',
      ewtc: '85°F',
      lwtc: '95°F',
      function: 'Primary cooling machine',
    },
    STATUS.WORKING,
    '475 ton'
  ),
  createEquipment(
    'CH02',
    'Chiller 02',
    'Chiller',
    'Working duty chiller identical to CH01. It shares the cooling load and keeps chilled water available for the building demand.',
    {
      capacity: '475 ton',
      evaporatorFlow: '1140 GPM',
      condenserFlow: '1800 GPM',
      ewte: '55°F',
      lwte: '45°F',
      ewtc: '85°F',
      lwtc: '95°F',
      function: 'Primary cooling machine',
    },
    STATUS.WORKING,
    '475 ton'
  ),
  createEquipment(
    'CH03',
    'Chiller 03',
    'Chiller',
    'Standby chiller used as backup or for peak demand. It can be staged in when plant load increases or another chiller is unavailable.',
    {
      capacity: '475 ton',
      evaporatorFlow: '1140 GPM',
      condenserFlow: '1800 GPM',
      ewte: '55°F',
      lwte: '45°F',
      ewtc: '85°F',
      lwtc: '95°F',
      function: 'Standby / peak load support',
    },
    STATUS.STANDBY,
    '475 ton'
  ),

  createEquipment(
    'PCHWP01',
    'Primary Chilled Water Pump 01',
    'Pump',
    'Primary chilled water pump 01 circulates water through the chiller evaporator side and maintains the primary loop flow.',
    {
      flow: '1140 GPM',
      head: '17 psi',
      function: 'Primary evaporator loop circulation',
      statusRole: 'Working',
    },
    STATUS.WORKING,
    '1140 GPM'
  ),
  createEquipment(
    'PCHWP02',
    'Primary Chilled Water Pump 02',
    'Pump',
    'Primary chilled water pump 02 shares primary evaporator loop duty with pump 01.',
    {
      flow: '1140 GPM',
      head: '17 psi',
      function: 'Primary evaporator loop circulation',
      statusRole: 'Working',
    },
    STATUS.WORKING,
    '1140 GPM'
  ),
  createEquipment(
    'PCHWP03',
    'Primary Chilled Water Pump 03',
    'Pump',
    'Primary chilled water pump 03 remains available as standby for redundancy or peak loading.',
    {
      flow: '1140 GPM',
      head: '17 psi',
      function: 'Primary evaporator loop circulation',
      statusRole: 'Standby',
    },
    STATUS.STANDBY,
    '1140 GPM'
  ),

  createEquipment(
    'SCHWP01',
    'Secondary Chilled Water Pump 01',
    'Pump',
    'Secondary pump 01 pushes chilled water from the plant toward the building load side.',
    {
      flow: '760 GPM',
      head: '34 psi',
      function: 'Building distribution pumping',
      statusRole: 'Working',
    },
    STATUS.WORKING,
    '760 GPM'
  ),
  createEquipment(
    'SCHWP02',
    'Secondary Chilled Water Pump 02',
    'Pump',
    'Secondary pump 02 supports chilled water distribution to AHUs and FCUs.',
    {
      flow: '760 GPM',
      head: '34 psi',
      function: 'Building distribution pumping',
      statusRole: 'Working',
    },
    STATUS.WORKING,
    '760 GPM'
  ),
  createEquipment(
    'SCHWP03',
    'Secondary Chilled Water Pump 03',
    'Pump',
    'Secondary pump 03 is another working distribution pump for the building loop.',
    {
      flow: '760 GPM',
      head: '34 psi',
      function: 'Building distribution pumping',
      statusRole: 'Working',
    },
    STATUS.WORKING,
    '760 GPM'
  ),
  createEquipment(
    'SCHWP04',
    'Secondary Chilled Water Pump 04',
    'Pump',
    'Secondary pump 04 is standby for redundancy on the secondary chilled water loop.',
    {
      flow: '760 GPM',
      head: '34 psi',
      function: 'Building distribution pumping',
      statusRole: 'Standby',
    },
    STATUS.STANDBY,
    '760 GPM'
  ),

  createEquipment(
    'CDWP01',
    'Condenser Water Pump 01',
    'Pump',
    'Condenser pump 01 circulates water between chillers and cooling towers for heat rejection.',
    {
      flow: '1805 GPM',
      head: '34 psi',
      function: 'Condenser water circulation',
      statusRole: 'Working',
    },
    STATUS.WORKING,
    '1805 GPM'
  ),
  createEquipment(
    'CDWP02',
    'Condenser Water Pump 02',
    'Pump',
    'Condenser pump 02 shares heat rejection loop duty with pump 01.',
    {
      flow: '1805 GPM',
      head: '34 psi',
      function: 'Condenser water circulation',
      statusRole: 'Working',
    },
    STATUS.WORKING,
    '1805 GPM'
  ),
  createEquipment(
    'CDWP03',
    'Condenser Water Pump 03',
    'Pump',
    'Condenser pump 03 remains standby and can be enabled when needed.',
    {
      flow: '1805 GPM',
      head: '34 psi',
      function: 'Condenser water circulation',
      statusRole: 'Standby',
    },
    STATUS.STANDBY,
    '1805 GPM'
  ),

  createEquipment(
    'CT01',
    'Cooling Tower 01',
    'CoolingTower',
    'Cooling tower 01 rejects heat from the condenser water loop to ambient air using evaporative cooling.',
    {
      capacity: '600 ton',
      ewt: '95°F',
      lwt: '85°F',
      flow: '1800 GPM',
      function: 'Heat rejection to atmosphere',
    },
    STATUS.WORKING,
    '600 ton'
  ),
  createEquipment(
    'CT02',
    'Cooling Tower 02',
    'CoolingTower',
    'Cooling tower 02 shares condenser water heat rejection duty with CT01.',
    {
      capacity: '600 ton',
      ewt: '95°F',
      lwt: '85°F',
      flow: '1800 GPM',
      function: 'Heat rejection to atmosphere',
    },
    STATUS.WORKING,
    '600 ton'
  ),
  createEquipment(
    'CT03',
    'Cooling Tower 03',
    'CoolingTower',
    'Cooling tower 03 is standby and available during high load or maintenance conditions.',
    {
      capacity: '600 ton',
      ewt: '95°F',
      lwt: '85°F',
      flow: '1800 GPM',
      function: 'Heat rejection to atmosphere',
    },
    STATUS.STANDBY,
    '600 ton'
  ),

  createEquipment(
    'AHU01',
    'Air Handling Unit 01',
    'AHU',
    'AHU01 receives chilled water from the plant and uses its cooling coil plus supply fan to condition and distribute air to indoor zones.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Air + Chilled Water',
      function: 'Cooling and air distribution',
      waterConnection: 'CHWS / CHWR',
      control: 'Motorized control valve',
    }
  ),
  createEquipment(
    'AHU02',
    'Air Handling Unit 02',
    'AHU',
    'AHU02 is a terminal air-side unit that cools supply air using chilled water from the plant before sending air to occupied spaces.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Air + Chilled Water',
      function: 'Cooling and air distribution',
      waterConnection: 'CHWS / CHWR',
      control: 'Motorized control valve',
    }
  ),
  createEquipment(
    'AHU03',
    'Air Handling Unit 03',
    'AHU',
    'AHU03 handles part of the building thermal load by transferring chilled water cooling into the moving air stream.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Air + Chilled Water',
      function: 'Cooling and air distribution',
      waterConnection: 'CHWS / CHWR',
      control: 'Motorized control valve',
    }
  ),
  createEquipment(
    'AHU04',
    'Air Handling Unit 04',
    'AHU',
    'AHU04 is another air handling terminal that removes heat from indoor air using the chilled water network.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Air + Chilled Water',
      function: 'Cooling and air distribution',
      waterConnection: 'CHWS / CHWR',
      control: 'Motorized control valve',
    }
  ),

  createEquipment(
    'FCU01',
    'Fan Coil Unit 01',
    'FCU',
    'FCU01 is a local terminal cooling unit that circulates room air over a chilled water coil for zone-level temperature control.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Air + Chilled Water',
      function: 'Local zone cooling',
      waterConnection: 'CHWS / CHWR',
      control: 'Local coil control',
    }
  ),
  createEquipment(
    'FCU02',
    'Fan Coil Unit 02',
    'FCU',
    'FCU02 provides localized cooling in its serving zone using chilled water supplied from the plant.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Air + Chilled Water',
      function: 'Local zone cooling',
      waterConnection: 'CHWS / CHWR',
      control: 'Local coil control',
    }
  ),
  createEquipment(
    'FCU03',
    'Fan Coil Unit 03',
    'FCU',
    'FCU03 receives chilled water and cools recirculated room air for occupant comfort in the connected zone.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Air + Chilled Water',
      function: 'Local zone cooling',
      waterConnection: 'CHWS / CHWR',
      control: 'Local coil control',
    }
  ),

  createValve(
    'AHU01-MCV-1',
    'AHU01 Motorized Control Valve',
    'This motorized control valve regulates chilled water flow into AHU01 based on load demand, thermostat signal, or BMS command.',
    {
      equipment: 'AHU01',
      loop: 'Chilled Water Loop',
      function: 'Modulates flow to AHU coil',
      controlMode: 'Automatic',
      valveType: 'Motorized Control Valve',
    }
  ),
  createValve(
    'AHU02-MCV-1',
    'AHU02 Motorized Control Valve',
    'This valve modulates chilled water entering AHU02 so that the AHU coil can match required cooling demand.',
    {
      equipment: 'AHU02',
      loop: 'Chilled Water Loop',
      function: 'Modulates flow to AHU coil',
      controlMode: 'Automatic',
      valveType: 'Motorized Control Valve',
    }
  ),
  createValve(
    'AHU03-MCV-1',
    'AHU03 Motorized Control Valve',
    'This control valve opens or closes proportionally to maintain the desired cooling duty for AHU03.',
    {
      equipment: 'AHU03',
      loop: 'Chilled Water Loop',
      function: 'Modulates flow to AHU coil',
      controlMode: 'Automatic',
      valveType: 'Motorized Control Valve',
    }
  ),
  createValve(
    'AHU04-MCV-1',
    'AHU04 Motorized Control Valve',
    'This valve manages chilled water flow through the AHU04 coil to maintain zone cooling requirements.',
    {
      equipment: 'AHU04',
      loop: 'Chilled Water Loop',
      function: 'Modulates flow to AHU coil',
      controlMode: 'Automatic',
      valveType: 'Motorized Control Valve',
    }
  ),

  createValve(
    'PCHWP01-GV-1',
    'PCHWP01 Suction Gate Valve',
    'This gate valve isolates PCHWP01 from the upstream return side for maintenance or shutdown.',
    {
      equipment: 'PCHWP01',
      valveLocation: 'Suction',
      function: 'Isolation for maintenance',
      valveType: 'Gate Valve',
    }
  ),
  createValve(
    'PCHWP01-GV-2',
    'PCHWP01 Discharge Gate Valve',
    'This gate valve isolates the discharge side of PCHWP01 from the downstream evaporator circuit.',
    {
      equipment: 'PCHWP01',
      valveLocation: 'Discharge',
      function: 'Isolation on discharge line',
      valveType: 'Gate Valve',
    }
  ),
  createValve(
    'PCHWP01-GV-3',
    'PCHWP01 Service Isolation Valve',
    'This valve supports pump servicing and sectional isolation around the PCHWP01 assembly.',
    {
      equipment: 'PCHWP01',
      valveLocation: 'Service Branch',
      function: 'Sectional isolation',
      valveType: 'Gate Valve',
    }
  ),

  createEquipment(
    'ET01',
    'Expansion Tank',
    'ExpansionTank',
    'The expansion tank absorbs volumetric changes in the chilled water system and helps stabilize system pressure.',
    {
      function: 'Pressure stabilization',
      loop: 'Chilled Water Loop',
      connection: 'Closed system',
    }
  ),
  createEquipment(
    'AS01',
    'Air Separator',
    'AirSeparator',
    'The air separator removes entrained air from the closed chilled water system to improve hydraulic performance.',
    {
      function: 'Air removal',
      loop: 'Chilled Water Loop',
      connection: 'Closed system',
    }
  ),
  createEquipment(
    'CP01',
    'Chemical Pot Feeder',
    'ChemicalPotFeeder',
    'The chemical pot feeder is used to dose chemicals into the water loop for treatment, corrosion control, or biological control.',
    {
      function: 'Water treatment',
      loop: 'Water loop support',
      purpose: 'Chemical dosing',
    }
  ),

  createEquipment(
    'BASIN01',
    'Cooling Tower Basin 01',
    'CoolingTowerBasin',
    'The basin collects cooled condenser water at the bottom of CT01 before it is pumped back into the plant.',
    {
      relatedTower: 'CT01',
      function: 'Collect cooled tower water',
      medium: 'Condenser Water',
    }
  ),
  createEquipment(
    'BASIN02',
    'Cooling Tower Basin 02',
    'CoolingTowerBasin',
    'The basin stores cooled condenser water below CT02 for recirculation.',
    {
      relatedTower: 'CT02',
      function: 'Collect cooled tower water',
      medium: 'Condenser Water',
    }
  ),
  createEquipment(
    'BASIN03',
    'Cooling Tower Basin 03',
    'CoolingTowerBasin',
    'The basin below CT03 collects cooled condenser water when the standby tower is in operation.',
    {
      relatedTower: 'CT03',
      function: 'Collect cooled tower water',
      medium: 'Condenser Water',
    }
  ),

  createEquipment(
    'TK01',
    'Chilled Water Storage Tank 01',
    'StorageTank',
    'TK01 is a large insulated chilled water storage tank. It receives chilled water from the plant supply side and stores cooling energy so the system can buffer demand fluctuations and support distribution stability.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Chilled Water',
      function: 'Thermal storage / buffer tank',
      capacity: '180 KL',
      level: '74%',
      waterTemperature: 'Approx. 6.4°C',
      designTemperature: '4°C to 8°C',
      pressure: 'Approx. 1.9 bar',
      mode: 'Charging',
      insulation: 'PUF insulated with metal cladding',
      connectedSupply: 'TK01-SUP',
      connectedReturn: 'TK01-RET',
    },
    STATUS.WORKING,
    '180 KL'
  ),
  createEquipment(
    'TK02',
    'Chilled Water Storage Tank 02',
    'StorageTank',
    'TK02 is a parallel chilled water storage tank connected with TK01. It provides additional chilled water storage volume for peak load support, hydraulic buffering, and smoother plant operation.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Chilled Water',
      function: 'Thermal storage / buffer tank',
      capacity: '180 KL',
      level: '68%',
      waterTemperature: 'Approx. 6.6°C',
      designTemperature: '4°C to 8°C',
      pressure: 'Approx. 1.8 bar',
      mode: 'Buffer Assist',
      insulation: 'PUF insulated with metal cladding',
      connectedSupply: 'TK02-SUP',
      connectedReturn: 'TK02-RET',
    },
    STATUS.WORKING,
    '180 KL'
  ),

  createPipe(
    'TANK-CHWS-H',
    'Tank Chilled Water Supply Header',
    'This tank supply header routes chilled water from the plant chilled water supply side into the storage tank charging branches.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Chilled Water Supply',
      direction: 'Plant to Tank Storage',
      temperature: 'Approx. 6.2°C',
      function: 'Feeds chilled water into storage tanks',
      insulation: 'Yes',
    },
    STATUS.WORKING,
    '250 mm CHWS Tank Header'
  ),
  createPipe(
    'TANK-CHWR-H',
    'Tank Chilled Water Return Header',
    'This tank return header carries water from the storage tanks back toward the chilled water return and distribution side, depending on tank charge and discharge operation.',
    {
      loop: 'Chilled Water Loop',
      medium: 'Chilled Water Return',
      direction: 'Tank Storage to Distribution / Return',
      temperature: 'Approx. 9.5°C',
      function: 'Collects discharge flow from storage tanks',
      insulation: 'Yes',
    },
    STATUS.WORKING,
    '250 mm CHWR Tank Header'
  ),
];

const dynamicPipeEntries = [
  createPipe(
    'CH01-CHWR',
    'CH01 Chilled Water Return Branch',
    'This branch pipe carries warm return chilled water from the return header into CH01 evaporator inlet.',
    {
      source: 'CHWR-H',
      destination: 'CH01 Evaporator',
      medium: 'Chilled Water Return',
      function: 'Feeds return water into CH01',
      temperature: 'Approx. 12°C',
    },
    STATUS.WORKING,
    'Branch Pipe'
  ),
  createPipe(
    'CH01-CHWS',
    'CH01 Chilled Water Supply Branch',
    'This branch sends cooled chilled water from CH01 back into the main chilled water supply header.',
    {
      source: 'CH01 Evaporator',
      destination: 'CHWS-H',
      medium: 'Chilled Water Supply',
      function: 'Returns cooled water to supply header',
      temperature: 'Approx. 7°C',
    },
    STATUS.WORKING,
    'Branch Pipe'
  ),
  createPipe(
    'CH01-CDWS',
    'CH01 Condenser Water Supply Branch',
    'This branch brings relatively cool condenser water from the tower loop into CH01 condenser for heat pickup.',
    {
      source: 'CDWS-H',
      destination: 'CH01 Condenser',
      medium: 'Condenser Water Supply',
      function: 'Supplies cool tower water to CH01',
      temperature: 'Approx. 29°C',
    },
    STATUS.WORKING,
    'Branch Pipe'
  ),
  createPipe(
    'CH01-CDWR',
    'CH01 Condenser Water Return Branch',
    'This branch returns heated condenser water from CH01 condenser back toward the cooling towers.',
    {
      source: 'CH01 Condenser',
      destination: 'CDWR-H',
      medium: 'Condenser Water Return',
      function: 'Carries rejected heat away from CH01',
      temperature: 'Approx. 35°C',
    },
    STATUS.WORKING,
    'Branch Pipe'
  ),
  createPipe(
    'CH02-CHWR',
    'CH02 Chilled Water Return Branch',
    'This branch pipe carries warm return chilled water into CH02 evaporator inlet.',
    {
      source: 'CHWR-H',
      destination: 'CH02 Evaporator',
      medium: 'Chilled Water Return',
      function: 'Feeds return water into CH02',
      temperature: 'Approx. 12°C',
    }
  ),
  createPipe(
    'CH02-CHWS',
    'CH02 Chilled Water Supply Branch',
    'This branch sends cooled chilled water from CH02 into the main supply header.',
    {
      source: 'CH02 Evaporator',
      destination: 'CHWS-H',
      medium: 'Chilled Water Supply',
      function: 'Returns cooled water to supply header',
      temperature: 'Approx. 7°C',
    }
  ),
  createPipe(
    'CH02-CDWS',
    'CH02 Condenser Water Supply Branch',
    'This branch supplies cool condenser water from the cooling tower side into CH02 condenser.',
    {
      source: 'CDWS-H',
      destination: 'CH02 Condenser',
      medium: 'Condenser Water Supply',
      function: 'Tower water inlet to CH02 condenser',
      temperature: 'Approx. 29°C',
    }
  ),
  createPipe(
    'CH02-CDWR',
    'CH02 Condenser Water Return Branch',
    'This branch returns heated condenser water from CH02 toward the condenser return header.',
    {
      source: 'CH02 Condenser',
      destination: 'CDWR-H',
      medium: 'Condenser Water Return',
      function: 'Rejects chiller heat to tower loop',
      temperature: 'Approx. 35°C',
    }
  ),
  createPipe(
    'CH03-CHWR',
    'CH03 Chilled Water Return Branch',
    'This branch carries warm return water into the standby CH03 evaporator when the unit is active.',
    {
      source: 'CHWR-H',
      destination: 'CH03 Evaporator',
      medium: 'Chilled Water Return',
      function: 'Feeds return water into CH03',
      temperature: 'Approx. 12°C',
    },
    STATUS.STANDBY
  ),
  createPipe(
    'CH03-CHWS',
    'CH03 Chilled Water Supply Branch',
    'This branch sends cooled water from CH03 into the chilled water supply header when CH03 is enabled.',
    {
      source: 'CH03 Evaporator',
      destination: 'CHWS-H',
      medium: 'Chilled Water Supply',
      function: 'Supplies cooled water from CH03',
      temperature: 'Approx. 7°C',
    },
    STATUS.STANDBY
  ),
  createPipe(
    'CH03-CDWS',
    'CH03 Condenser Water Supply Branch',
    'This branch carries tower water into CH03 condenser when the standby chiller is in operation.',
    {
      source: 'CDWS-H',
      destination: 'CH03 Condenser',
      medium: 'Condenser Water Supply',
      function: 'Supplies condenser cooling to CH03',
      temperature: 'Approx. 29°C',
    },
    STATUS.STANDBY
  ),
  createPipe(
    'CH03-CDWR',
    'CH03 Condenser Water Return Branch',
    'This branch returns heated condenser water from CH03 back to the tower loop.',
    {
      source: 'CH03 Condenser',
      destination: 'CDWR-H',
      medium: 'Condenser Water Return',
      function: 'Heat rejection branch from CH03',
      temperature: 'Approx. 35°C',
    },
    STATUS.STANDBY
  ),

  createPipe(
    'PCHWP01-SUCT',
    'PCHWP01 Suction Pipe',
    'This suction pipe brings return chilled water from the return header into primary pump PCHWP01.',
    {
      source: 'CHWR-H',
      destination: 'PCHWP01',
      medium: 'Chilled Water Return',
      function: 'Pump suction',
      temperature: 'Approx. 12°C',
    }
  ),
  createPipe(
    'PCHWP01-DISC',
    'PCHWP01 Discharge Pipe',
    'This discharge pipe sends water from PCHWP01 into the primary evaporator circulation path.',
    {
      source: 'PCHWP01',
      destination: 'Primary CHW Circuit',
      medium: 'Chilled Water',
      function: 'Pump discharge',
      pressureRole: 'Boost flow and circulation',
    }
  ),
  createPipe(
    'PCHWP02-SUCT',
    'PCHWP02 Suction Pipe',
    'This suction pipe feeds return water into primary pump PCHWP02.',
    {
      source: 'CHWR-H',
      destination: 'PCHWP02',
      medium: 'Chilled Water Return',
      function: 'Pump suction',
      temperature: 'Approx. 12°C',
    }
  ),
  createPipe(
    'PCHWP02-DISC',
    'PCHWP02 Discharge Pipe',
    'This pipe discharges primary loop water from PCHWP02 toward the chiller evaporator circuit.',
    {
      source: 'PCHWP02',
      destination: 'Primary CHW Circuit',
      medium: 'Chilled Water',
      function: 'Pump discharge',
      pressureRole: 'Boost flow and circulation',
    }
  ),
  createPipe(
    'PCHWP03-SUCT',
    'PCHWP03 Suction Pipe',
    'This suction pipe connects the return header to standby primary pump PCHWP03.',
    {
      source: 'CHWR-H',
      destination: 'PCHWP03',
      medium: 'Chilled Water Return',
      function: 'Pump suction',
      temperature: 'Approx. 12°C',
    },
    STATUS.STANDBY
  ),
  createPipe(
    'PCHWP03-DISC',
    'PCHWP03 Discharge Pipe',
    'This discharge branch sends water from standby primary pump PCHWP03 into the evaporator side when enabled.',
    {
      source: 'PCHWP03',
      destination: 'Primary CHW Circuit',
      medium: 'Chilled Water',
      function: 'Pump discharge',
      pressureRole: 'Boost flow and circulation',
    },
    STATUS.STANDBY
  ),

  createPipe(
    'SCHWP01-CHWS',
    'SCHWP01 CHWS Branch',
    'This secondary chilled water supply branch moves cold water from the supply header into SCHWP01 for building delivery.',
    {
      source: 'CHWS-H',
      destination: 'SCHWP01',
      medium: 'Chilled Water Supply',
      function: 'Secondary supply pumping',
      temperature: 'Approx. 7°C',
    }
  ),
  createPipe(
    'SCHWP01-CHWR',
    'SCHWP01 CHWR Branch',
    'This return branch reconnects water from secondary circulation back into the system return side.',
    {
      source: 'Secondary Return',
      destination: 'CHWR-H',
      medium: 'Chilled Water Return',
      function: 'Secondary return circulation',
      temperature: 'Approx. 12°C',
    }
  ),
  createPipe(
    'SCHWP02-CHWS',
    'SCHWP02 CHWS Branch',
    'This branch carries cold supply water through SCHWP02 for downstream building distribution.',
    {
      source: 'CHWS-H',
      destination: 'SCHWP02',
      medium: 'Chilled Water Supply',
      function: 'Secondary supply pumping',
      temperature: 'Approx. 7°C',
    }
  ),
  createPipe(
    'SCHWP02-CHWR',
    'SCHWP02 CHWR Branch',
    'This branch returns water from SCHWP02 flow path back into the return side.',
    {
      source: 'Secondary Return',
      destination: 'CHWR-H',
      medium: 'Chilled Water Return',
      function: 'Secondary return circulation',
      temperature: 'Approx. 12°C',
    }
  ),
  createPipe(
    'SCHWP03-CHWS',
    'SCHWP03 CHWS Branch',
    'This branch supplies chilled water through SCHWP03 into the distribution network.',
    {
      source: 'CHWS-H',
      destination: 'SCHWP03',
      medium: 'Chilled Water Supply',
      function: 'Secondary supply pumping',
      temperature: 'Approx. 7°C',
    }
  ),
  createPipe(
    'SCHWP03-CHWR',
    'SCHWP03 CHWR Branch',
    'This branch returns water from the SCHWP03-connected loop into the return side.',
    {
      source: 'Secondary Return',
      destination: 'CHWR-H',
      medium: 'Chilled Water Return',
      function: 'Secondary return circulation',
      temperature: 'Approx. 12°C',
    }
  ),
  createPipe(
    'SCHWP04-CHWS',
    'SCHWP04 CHWS Branch',
    'This branch serves standby secondary pump SCHWP04 for backup building chilled water distribution.',
    {
      source: 'CHWS-H',
      destination: 'SCHWP04',
      medium: 'Chilled Water Supply',
      function: 'Standby secondary supply pumping',
      temperature: 'Approx. 7°C',
    },
    STATUS.STANDBY
  ),
  createPipe(
    'SCHWP04-CHWR',
    'SCHWP04 CHWR Branch',
    'This return branch is associated with standby secondary pump SCHWP04.',
    {
      source: 'Secondary Return',
      destination: 'CHWR-H',
      medium: 'Chilled Water Return',
      function: 'Standby secondary return circulation',
      temperature: 'Approx. 12°C',
    },
    STATUS.STANDBY
  ),

  createPipe(
    'AHU01-SUP',
    'AHU01 Chilled Water Supply Pipe',
    'This supply branch sends chilled water from the building supply header to AHU01 coil.',
    {
      source: 'BLDG-CHWS',
      destination: 'AHU01',
      medium: 'Chilled Water Supply',
      function: 'Feeds AHU01 cooling coil',
      temperature: 'Approx. 7°C',
    }
  ),
  createPipe(
    'AHU01-RET',
    'AHU01 Chilled Water Return Pipe',
    'This return branch carries warmed water from AHU01 coil back to the return header.',
    {
      source: 'AHU01',
      destination: 'BLDG-CHWR',
      medium: 'Chilled Water Return',
      function: 'Returns heat from AHU01 coil',
      temperature: 'Approx. 12°C',
    }
  ),
  createPipe(
    'AHU02-SUP',
    'AHU02 Chilled Water Supply Pipe',
    'This branch supplies chilled water to AHU02 cooling coil.',
    {
      source: 'BLDG-CHWS',
      destination: 'AHU02',
      medium: 'Chilled Water Supply',
      function: 'Feeds AHU02 cooling coil',
      temperature: 'Approx. 7°C',
    }
  ),
  createPipe(
    'AHU02-RET',
    'AHU02 Chilled Water Return Pipe',
    'This branch returns warmed water from AHU02 back into the plant return network.',
    {
      source: 'AHU02',
      destination: 'BLDG-CHWR',
      medium: 'Chilled Water Return',
      function: 'Returns heat from AHU02 coil',
      temperature: 'Approx. 12°C',
    }
  ),
  createPipe(
    'AHU03-SUP',
    'AHU03 Chilled Water Supply Pipe',
    'This branch supplies chilled water to AHU03 so the unit can cool ventilation air.',
    {
      source: 'BLDG-CHWS',
      destination: 'AHU03',
      medium: 'Chilled Water Supply',
      function: 'Feeds AHU03 cooling coil',
      temperature: 'Approx. 7°C',
    }
  ),
  createPipe(
    'AHU03-RET',
    'AHU03 Chilled Water Return Pipe',
    'This branch returns warmed water from AHU03 to the return header.',
    {
      source: 'AHU03',
      destination: 'BLDG-CHWR',
      medium: 'Chilled Water Return',
      function: 'Returns heat from AHU03 coil',
      temperature: 'Approx. 12°C',
    }
  ),
  createPipe(
    'AHU04-SUP',
    'AHU04 Chilled Water Supply Pipe',
    'This branch provides chilled water to AHU04 coil for air cooling.',
    {
      source: 'BLDG-CHWS',
      destination: 'AHU04',
      medium: 'Chilled Water Supply',
      function: 'Feeds AHU04 cooling coil',
      temperature: 'Approx. 7°C',
    }
  ),
  createPipe(
    'AHU04-RET',
    'AHU04 Chilled Water Return Pipe',
    'This branch takes warmed water from AHU04 back to the return side of the chilled water loop.',
    {
      source: 'AHU04',
      destination: 'BLDG-CHWR',
      medium: 'Chilled Water Return',
      function: 'Returns heat from AHU04 coil',
      temperature: 'Approx. 12°C',
    }
  ),

  createPipe(
    'FCU01-SUP',
    'FCU01 Chilled Water Supply Pipe',
    'This supply pipe feeds chilled water into FCU01 for local zone cooling.',
    {
      source: 'BLDG-CHWS',
      destination: 'FCU01',
      medium: 'Chilled Water Supply',
      function: 'Feeds FCU01 cooling coil',
      temperature: 'Approx. 7°C',
    }
  ),
  createPipe(
    'FCU01-RET',
    'FCU01 Chilled Water Return Pipe',
    'This pipe returns warmed water from FCU01 back to the chilled water return network.',
    {
      source: 'FCU01',
      destination: 'BLDG-CHWR',
      medium: 'Chilled Water Return',
      function: 'Returns heat from FCU01',
      temperature: 'Approx. 12°C',
    }
  ),
  createPipe(
    'FCU02-SUP',
    'FCU02 Chilled Water Supply Pipe',
    'This supply pipe carries chilled water from the header to FCU02.',
    {
      source: 'BLDG-CHWS',
      destination: 'FCU02',
      medium: 'Chilled Water Supply',
      function: 'Feeds FCU02 cooling coil',
      temperature: 'Approx. 7°C',
    }
  ),
  createPipe(
    'FCU02-RET',
    'FCU02 Chilled Water Return Pipe',
    'This return pipe takes heated water from FCU02 back into the return network.',
    {
      source: 'FCU02',
      destination: 'BLDG-CHWR',
      medium: 'Chilled Water Return',
      function: 'Returns heat from FCU02',
      temperature: 'Approx. 12°C',
    }
  ),
  createPipe(
    'FCU03-SUP',
    'FCU03 Chilled Water Supply Pipe',
    'This supply branch serves FCU03 with chilled water for local area cooling.',
    {
      source: 'BLDG-CHWS',
      destination: 'FCU03',
      medium: 'Chilled Water Supply',
      function: 'Feeds FCU03 cooling coil',
      temperature: 'Approx. 7°C',
    }
  ),
  createPipe(
    'FCU03-RET',
    'FCU03 Chilled Water Return Pipe',
    'This return branch carries warmed water away from FCU03 and back toward the chiller plant.',
    {
      source: 'FCU03',
      destination: 'BLDG-CHWR',
      medium: 'Chilled Water Return',
      function: 'Returns heat from FCU03',
      temperature: 'Approx. 12°C',
    }
  ),

  createPipe(
    'CDWP01-SUCT',
    'CDWP01 Suction Pipe',
    'This suction pipe brings cooled tower water from the condenser supply header into condenser pump CDWP01.',
    {
      source: 'CDWS-H',
      destination: 'CDWP01',
      medium: 'Condenser Water Supply',
      function: 'Pump suction',
      temperature: 'Approx. 29°C',
    }
  ),
  createPipe(
    'CDWP01-DISC',
    'CDWP01 Discharge Pipe',
    'This discharge pipe sends condenser water from CDWP01 into the CH01 condenser, where it picks up refrigerant heat.',
    {
      source: 'CDWP01',
      destination: 'CH01 Condenser',
      medium: 'Condenser Water Supply',
      function: 'Pump discharge to chiller condenser',
      temperature: 'Approx. 29°C',
    }
  ),
  createPipe(
    'CDWP02-SUCT',
    'CDWP02 Suction Pipe',
    'This suction branch feeds condenser water into CDWP02.',
    {
      source: 'CDWS-H',
      destination: 'CDWP02',
      medium: 'Condenser Water Supply',
      function: 'Pump suction',
      temperature: 'Approx. 29°C',
    }
  ),
  createPipe(
    'CDWP02-DISC',
    'CDWP02 Discharge Pipe',
    'This branch discharges condenser water from CDWP02 into the CH02 condenser.',
    {
      source: 'CDWP02',
      destination: 'CH02 Condenser',
      medium: 'Condenser Water Supply',
      function: 'Pump discharge to chiller condenser',
      temperature: 'Approx. 29°C',
    }
  ),
  createPipe(
    'CDWP03-SUCT',
    'CDWP03 Suction Pipe',
    'This suction branch serves standby condenser pump CDWP03.',
    {
      source: 'CDWS-H',
      destination: 'CDWP03',
      medium: 'Condenser Water Supply',
      function: 'Pump suction',
      temperature: 'Approx. 29°C',
    },
    STATUS.STANDBY
  ),
  createPipe(
    'CDWP03-DISC',
    'CDWP03 Discharge Pipe',
    'This discharge pipe is used when standby condenser pump CDWP03 is in service.',
    {
      source: 'CDWP03',
      destination: 'CH03 Condenser',
      medium: 'Condenser Water Supply',
      function: 'Pump discharge to chiller condenser',
      temperature: 'Approx. 29°C',
    },
    STATUS.STANDBY
  ),

  createPipe(
    'CT01-COLD',
    'CT01 Cold Water Supply Pipe',
    'This pipe carries cooled condenser water from CT01 basin side back into the plant condenser water supply network.',
    {
      source: 'CT01',
      destination: 'CDWS-H',
      medium: 'Condenser Water Supply',
      function: 'Returns cooled tower water',
      temperature: 'Approx. 29°C',
    }
  ),
  createPipe(
    'CT01-HOT',
    'CT01 Hot Water Return Pipe',
    'This pipe takes heated condenser water from the plant to CT01 for heat rejection.',
    {
      source: 'CDWR-H',
      destination: 'CT01',
      medium: 'Condenser Water Return',
      function: 'Delivers hot water to cooling tower',
      temperature: 'Approx. 35°C',
    }
  ),
  createPipe(
    'CT02-COLD',
    'CT02 Cold Water Supply Pipe',
    'This pipe returns cooled tower water from CT02 into the condenser supply side.',
    {
      source: 'CT02',
      destination: 'CDWS-H',
      medium: 'Condenser Water Supply',
      function: 'Returns cooled tower water',
      temperature: 'Approx. 29°C',
    }
  ),
  createPipe(
    'CT02-HOT',
    'CT02 Hot Water Return Pipe',
    'This pipe carries hot condenser water from the plant to CT02.',
    {
      source: 'CDWR-H',
      destination: 'CT02',
      medium: 'Condenser Water Return',
      function: 'Delivers hot water to cooling tower',
      temperature: 'Approx. 35°C',
    }
  ),
  createPipe(
    'CT03-COLD',
    'CT03 Cold Water Supply Pipe',
    'This pipe returns cooled tower water from standby CT03 into the condenser water supply line when required.',
    {
      source: 'CT03',
      destination: 'CDWS-H',
      medium: 'Condenser Water Supply',
      function: 'Returns cooled tower water',
      temperature: 'Approx. 29°C',
    },
    STATUS.STANDBY
  ),
  createPipe(
    'CT03-HOT',
    'CT03 Hot Water Return Pipe',
    'This pipe takes hot condenser water to standby cooling tower CT03.',
    {
      source: 'CDWR-H',
      destination: 'CT03',
      medium: 'Condenser Water Return',
      function: 'Delivers hot water to cooling tower',
      temperature: 'Approx. 35°C',
    },
    STATUS.STANDBY
  ),

  createPipe(
    'TK01-SUP',
    'TK01 Tank Supply Branch',
    'This branch carries cold chilled water from the tank supply header into chilled water storage tank TK01 for charging and storage.',
    {
      source: 'TANK-CHWS-H',
      destination: 'TK01',
      medium: 'Chilled Water Supply',
      function: 'Charges TK01 with chilled water',
      temperature: 'Approx. 6.3°C',
      operation: 'Tank charging branch',
    },
    STATUS.WORKING,
    'Tank Branch Pipe'
  ),
  createPipe(
    'TK01-RET',
    'TK01 Tank Return Branch',
    'This branch allows stored chilled water from TK01 to discharge back into the return/distribution storage circuit based on plant demand.',
    {
      source: 'TK01',
      destination: 'TANK-CHWR-H',
      medium: 'Chilled Water Return',
      function: 'Discharges TK01 stored water',
      temperature: 'Approx. 8.9°C',
      operation: 'Tank discharge branch',
    },
    STATUS.WORKING,
    'Tank Branch Pipe'
  ),
  createPipe(
    'TK02-SUP',
    'TK02 Tank Supply Branch',
    'This branch carries cold chilled water from the tank supply header into chilled water storage tank TK02.',
    {
      source: 'TANK-CHWS-H',
      destination: 'TK02',
      medium: 'Chilled Water Supply',
      function: 'Charges TK02 with chilled water',
      temperature: 'Approx. 6.4°C',
      operation: 'Tank charging branch',
    },
    STATUS.WORKING,
    'Tank Branch Pipe'
  ),
  createPipe(
    'TK02-RET',
    'TK02 Tank Return Branch',
    'This branch allows chilled water stored in TK02 to return back into the tank return/distribution side when the system draws from storage.',
    {
      source: 'TK02',
      destination: 'TANK-CHWR-H',
      medium: 'Chilled Water Return',
      function: 'Discharges TK02 stored water',
      temperature: 'Approx. 9.1°C',
      operation: 'Tank discharge branch',
    },
    STATUS.WORKING,
    'Tank Branch Pipe'
  ),
];

export const allEquipment = [...staticEquipment, ...dynamicPipeEntries];