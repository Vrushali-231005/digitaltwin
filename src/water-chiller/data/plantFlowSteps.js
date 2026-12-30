export const plantFlowSteps = [
  {
    title: 'Building Return Water',
    metric: 'CHWR ~12°C',
    description:
      'Warm return water comes back from AHUs and FCUs after absorbing heat from room air.',
  },
  {
    title: 'Evaporator Cooling',
    metric: 'CHWS ~7°C',
    description:
      'Inside the evaporator, refrigerant absorbs heat from the return water and chills it.',
  },
  {
    title: 'Compressor Compression',
    metric: 'Low P vapor → High P hot vapor',
    description:
      'The compressor raises refrigerant pressure and temperature so the heat can be rejected in the condenser.',
  },
  {
    title: 'Condenser Heat Transfer',
    metric: 'Heat moves to CDW loop',
    description:
      'Hot refrigerant transfers heat into condenser water and condenses back toward liquid state.',
  },
  {
    title: 'Cooling Tower Rejection',
    metric: 'CDW ~35°C to ~29°C',
    description:
      'Cooling tower fans and evaporation reject heat to atmosphere and cool the condenser water.',
  },
  {
    title: 'Supply to Building',
    metric: 'Cold CHWS to AHUs/FCUs',
    description:
      'Secondary pumps deliver chilled water back to the building to cool spaces again.',
  },
];