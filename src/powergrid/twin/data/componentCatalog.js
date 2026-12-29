// Catalog of every power-system component represented in this twin.
// `physical: true` entries have a matching 3D instance somewhere in the
// scene (click it to select this entry). `physical: false` entries are
// control-room/software/organizational concepts with no single physical
// shape to click - they're browsable from the "Systems & Software" panel
// instead, using the same detail view.
const C = {
  // ---------------- Generation ----------------
  'generation-plant': {
    name: 'Power Generation Plant',
    category: 'Generation',
    physical: true,
    description:
      'The generating station where primary energy (fuel, steam, water or wind) is converted into electrical energy. This site models a small generation hall feeding the switchyard through step-up transformers.',
    specs: { 'Installed capacity': '2 x 60 MW', 'Generation voltage': '11 kV', Type: 'Thermal / synchronous' },
  },
  generator: {
    name: 'Generator (Alternator)',
    category: 'Generation',
    physical: true,
    description:
      'A synchronous alternator that converts mechanical rotation from a turbine or engine into three-phase AC electrical power at the generator terminal voltage.',
    specs: { Rating: '60 MVA', 'Terminal voltage': '11 kV', Speed: '3000 rpm', 'Power factor': '0.85 lag' },
  },
  'step-up-transformer': {
    name: 'Step-up Transformer',
    category: 'Generation',
    physical: true,
    description:
      'Raises the generator terminal voltage up to transmission level so power can travel long distances with lower current and lower resistive losses.',
    specs: { Rating: '75 MVA', 'Voltage ratio': '11 kV / 220 kV', Cooling: 'ONAN/ONAF', Vector: 'YNd11' },
  },
  'diesel-generator': {
    name: 'Diesel Generator (Backup)',
    category: 'Generation',
    physical: true,
    description:
      'A standalone diesel-engine genset that supplies emergency backup power to station auxiliaries (relays, SCADA, cooling) if the main supply is lost, and can support a black start.',
    specs: { Rating: '500 kVA', Voltage: '415 V', Fuel: 'Diesel', Autonomy: '24 h at full load' },
  },
  'renewable-energy-plant': {
    name: 'Renewable Energy Plant (Solar/Wind/Hydro)',
    category: 'Generation',
    physical: true,
    description:
      'Distributed renewable generation feeding the local grid. Modeled here as a small ground-mount solar array; wind and hydro plants connect the same way via their own step-up transformer.',
    specs: { Type: 'Solar PV (modeled)', Capacity: '2 MWp', Inverters: 'String, grid-tied' },
  },
  'battery-energy-storage-system': {
    name: 'Battery Energy Storage System (BESS)',
    category: 'Generation',
    physical: true,
    description:
      'Containerized lithium-ion battery banks with power-conversion units that store surplus energy and discharge it back to the grid for peak shaving, frequency support and backup.',
    specs: { Capacity: '4 MWh', Power: '2 MW', Chemistry: 'LFP', Response: '< 1 cycle' },
  },
  microgrid: {
    name: 'Microgrid',
    category: 'Generation',
    physical: false,
    description:
      'The solar array, BESS and diesel generator here can disconnect from the main grid and operate independently as a self-sufficient microgrid supplying local loads during an upstream outage.',
    specs: { Mode: 'Grid-tied / islanded', 'Black-start source': 'Diesel generator + BESS' },
  },
  'synchronizing-panel': {
    name: 'Synchronizing Panel',
    category: 'Generation',
    physical: false,
    description:
      'Control-room panel used to match a generator’s voltage, frequency and phase angle to the grid before closing its breaker and connecting it in parallel.',
    specs: { Location: 'Control Building', Checks: 'Voltage, frequency, phase sequence' },
  },
  'black-start-system': {
    name: 'Black Start System',
    category: 'Generation',
    physical: false,
    description:
      'The capability to restart generation from a total shutdown without external grid support, using the diesel generator and BESS to energize auxiliaries and re-synchronize the plant.',
    specs: { 'Primary source': 'Diesel Generator', 'Secondary source': 'BESS' },
  },
  'backup-power-system': {
    name: 'Backup Power System',
    category: 'Generation',
    physical: false,
    description:
      'The combination of the Diesel Generator and BESS that keeps station auxiliaries, protection and SCADA alive if the normal supply is interrupted.',
    specs: { Sources: 'Diesel Generator, BESS' },
  },
  'automatic-voltage-regulator': {
    name: 'Automatic Voltage Regulator (AVR)',
    category: 'Generation',
    physical: false,
    description:
      'Continuously adjusts a generator’s field excitation to hold its terminal voltage constant as load changes.',
    specs: { Mounted: 'On each generator', 'Response time': '< 100 ms' },
  },

  // ---------------- Switchyard / Transmission ----------------
  switchyard: {
    name: 'Switchyard',
    category: 'Switchyard',
    physical: true,
    description:
      'The outdoor 220 kV switching yard where incoming generation, transmission lines and step-down transformers all connect through busbars, breakers and isolators. This installation uses Air-Insulated Switchgear (AIS).',
    specs: { Voltage: '220 kV', Layout: 'Double busbar, 8 bays', Insulation: 'Air (AIS)' },
  },
  'ais-substation': {
    name: 'AIS Substation (Air-Insulated Switchgear)',
    category: 'Switchyard',
    physical: false,
    description:
      'A substation where live conductors and switchgear are insulated by open air and separated by physical clearance distances - this is the type built here. It needs more land than GIS but is cheaper and easier to maintain.',
    specs: { 'Used on this site': 'Yes - the whole switchyard' },
  },
  'gis-substation': {
    name: 'GIS Substation (Gas-Insulated Switchgear)',
    category: 'Switchyard',
    physical: false,
    description:
      'An alternative substation design where busbars and breakers are sealed inside SF6-gas-filled metal enclosures, shrinking the footprint by 80-90%. Common in cities where land is scarce. Not used on this site.',
    specs: { 'Used on this site': 'No - shown here as a reference concept' },
  },
  'hvac-substation': {
    name: 'HVAC Substation',
    category: 'Switchyard',
    physical: false,
    description: 'A substation that switches and transforms high-voltage alternating current - i.e. this entire switchyard.',
    specs: { 'See also': 'Switchyard' },
  },
  'grid-substation': {
    name: 'Grid Substation',
    category: 'Switchyard',
    physical: false,
    description: 'General term for any substation that forms a node of the transmission grid, interconnecting lines, transformers and generation - this site is one.',
    specs: {},
  },
  'hvdc-converter-station': {
    name: 'HVDC Converter Station',
    category: 'Switchyard',
    physical: false,
    description:
      'Converts AC to high-voltage DC (rectifier station) or DC back to AC (inverter station) for long-distance bulk transmission or undersea links. This twin is an AC-only site and does not include one.',
    specs: { 'Present on this site': 'No' },
  },
  busbar: {
    name: 'Busbar',
    category: 'Switchyard',
    physical: true,
    description:
      'The rigid aluminium tube conductor that acts as a common electrical node, collecting power from incoming feeders and distributing it to outgoing bays. This yard runs a double busbar for redundancy.',
    specs: { Material: 'Aluminium tube', 'Rated current': '3150 A', Voltage: '220 kV' },
  },
  'circuit-breaker': {
    name: 'Circuit Breaker',
    category: 'Protection',
    physical: true,
    description:
      'An SF6 gas circuit breaker that interrupts fault or load current within a few cycles on command from a protective relay, isolating the faulted section before equipment is damaged.',
    specs: { 'Interrupting medium': 'SF6', 'Rated current': '2500 A', 'Breaking capacity': '40 kA', 'Operating time': '< 60 ms' },
  },
  isolator: {
    name: 'Isolator (Disconnect Switch)',
    category: 'Protection',
    physical: true,
    description:
      'A manually or motor-operated air-break switch that provides a visible open point for maintenance. Unlike a breaker it cannot interrupt load current - it is only opened after the adjacent breaker has cleared it.',
    specs: { Type: 'Double-break, motorized', Voltage: '220 kV' },
  },
  'lightning-arrester': {
    name: 'Lightning / Surge Arrester',
    category: 'Protection',
    physical: true,
    description:
      'A metal-oxide varistor stack that clamps and diverts lightning or switching overvoltages safely to earth, protecting transformers and other equipment from insulation breakdown.',
    specs: { Type: 'Metal-oxide, gapless', 'Rated voltage': '198 kV', 'Discharge current': '10 kA' },
  },
  'surge-protection-devices': {
    name: 'Surge Protection Devices',
    category: 'Protection',
    physical: false,
    description: 'General term covering lightning arresters and lower-voltage surge suppressors used throughout the network.',
    specs: { 'See also': 'Lightning / Surge Arrester' },
  },
  'current-transformer': {
    name: 'Current Transformer (CT)',
    category: 'Protection',
    physical: true,
    description:
      'Steps a high primary line current down to a standard secondary (typically 1 A or 5 A) so protective relays and meters can safely measure it.',
    specs: { Ratio: '2000:1 A', Accuracy: '0.2 (metering) / 5P20 (protection)' },
  },
  'potential-transformer': {
    name: 'Potential / Voltage Transformer (PT/VT)',
    category: 'Protection',
    physical: true,
    description:
      'Steps high line voltage down to a standard secondary (typically 110 V) so relays, meters and synchronizing equipment can safely measure it.',
    specs: { Ratio: '220 kV / 110 V', Type: 'Capacitor voltage transformer (CVT)' },
  },
  'protective-relays': {
    name: 'Protective Relays',
    category: 'Protection',
    physical: false,
    description:
      'Digital numerical relays that continuously watch CT/PT signals for fault conditions (overcurrent, differential, distance) and trip the associated breaker within milliseconds.',
    specs: { Location: 'Relay Panels, Control Building', Types: 'Overcurrent, differential, distance' },
  },
  'protection-panels': {
    name: 'Protection Panels',
    category: 'Protection',
    physical: true,
    description: 'Indoor/outdoor racks housing the protective relays, trip circuits and control switches for each switchyard bay.',
    specs: { Location: 'Beside Control Building' },
  },
  'relay-panels': {
    name: 'Relay Panels',
    category: 'Protection',
    physical: false,
    description: 'Same equipment as the Protection Panels - the term "relay panel" emphasizes the numerical relays mounted inside.',
    specs: { 'See also': 'Protection Panels' },
  },
  'neutral-grounding-resistor': {
    name: 'Neutral Grounding Resistor (NGR)',
    category: 'Protection',
    physical: true,
    description:
      'A resistor connected between a transformer neutral and earth that limits fault current during a single-line-to-ground fault, protecting equipment and limiting step/touch voltages.',
    specs: { Resistance: '≈ acted to limit fault to 400 A', Mounted: 'Transformer neutral' },
  },
  'earthing-grounding-system': {
    name: 'Earthing / Grounding System',
    category: 'Protection',
    physical: false,
    description:
      'A buried copper/steel mesh bonding every structure, tank and fence to a common ground potential, keeping touch and step voltages safe during faults. Not visible - it runs beneath the whole gravel yard.',
    specs: { Material: 'Copper grid, buried 0.6 m', 'Max grid resistance': '< 1 Ω' },
  },
  'fault-recorder': {
    name: 'Fault Recorder',
    category: 'Protection',
    physical: false,
    description: 'Captures high-speed waveform snapshots of voltage/current around a fault event for post-incident analysis.',
    specs: { Location: 'Control Building' },
  },
  'disturbance-recorder': {
    name: 'Disturbance Recorder',
    category: 'Protection',
    physical: false,
    description: 'Continuously logs slower power-quality disturbances (sags, swells, oscillations) across the busbars.',
    specs: { Location: 'Control Building' },
  },
  'line-fault-locator': {
    name: 'Line Fault Locator',
    category: 'Protection',
    physical: false,
    description: 'Uses impedance or traveling-wave measurements from both line ends to estimate the distance to a transmission-line fault.',
    specs: {},
  },
  'fault-detection-system': {
    name: 'Fault Detection System',
    category: 'Protection',
    physical: false,
    description: 'The overall scheme of CTs, PTs and relays that detects abnormal conditions and initiates protective tripping.',
    specs: {},
  },

  // ---------------- Transmission ----------------
  'transmission-line': {
    name: 'Transmission Line',
    category: 'Transmission',
    physical: true,
    description:
      'The overhead conductors that carry bulk power at high voltage over long distances between the switchyard and the wider grid, strung between lattice towers.',
    specs: { Voltage: '220 kV', Circuits: 'Single circuit, 3 phase + shield wire', Conductor: 'ACSR' },
  },
  'transmission-tower': {
    name: 'Transmission Tower',
    category: 'Transmission',
    physical: true,
    description:
      'A galvanized steel lattice tower that holds transmission conductors safely above the ground, sized for wind, ice and conductor tension loads.',
    specs: { Height: '≈ 26 m', Type: 'Suspension, self-supporting lattice' },
  },
  insulator: {
    name: 'Insulator',
    category: 'Transmission',
    physical: true,
    description:
      'Ceramic (porcelain) discs strung as a string that mechanically support a conductor from a tower or bus support while electrically isolating it from the grounded steelwork.',
    specs: { Material: 'Porcelain', String: '9-10 discs per 220 kV suspension string' },
  },
  'optical-ground-wire': {
    name: 'Optical Ground Wire (OPGW)',
    category: 'Communication',
    physical: true,
    description:
      'The top shield wire on the towers doubles as a lightning shield and carries embedded fiber-optic cores, giving the utility a private high-speed communication link along the line route.',
    specs: { Fibers: '24-core single-mode', Function: 'Lightning shield + telecom backbone' },
  },
  'power-line-carrier-communication': {
    name: 'Power Line Carrier Communication (PLCC)',
    category: 'Communication',
    physical: false,
    description:
      'An older technique that rides a high-frequency signal on the phase conductors themselves for teleprotection and voice, now largely superseded by OPGW on this line.',
    specs: {},
  },
  'dynamic-line-rating-system': {
    name: 'Dynamic Line Rating System',
    category: 'Communication',
    physical: false,
    description:
      'Uses real-time weather-station and PMU data to compute how much current a line can safely carry right now, instead of using a fixed conservative rating - unlocking extra transfer capacity on cool, windy days.',
    specs: { Inputs: 'Weather Station, PMU' },
  },

  // ---------------- Reactive power / power electronics ----------------
  'capacitor-bank': {
    name: 'Capacitor Bank (Shunt / Series Capacitor)',
    category: 'Power Electronics',
    physical: true,
    description:
      'Banks of power capacitors switched in to supply reactive power (kVAR), correcting power factor and supporting bus voltage during heavy load.',
    specs: { Rating: '20 MVAR', Type: 'Shunt, fixed/switched' },
  },
  'shunt-capacitor': {
    name: 'Shunt Capacitor',
    category: 'Power Electronics',
    physical: false,
    description: 'A capacitor bank connected across the bus (shunt) rather than in series with the line - the type installed on this site.',
    specs: { 'See also': 'Capacitor Bank' },
  },
  'series-capacitor': {
    name: 'Series Capacitor',
    category: 'Power Electronics',
    physical: false,
    description: 'A capacitor bank inserted in series with a long transmission line to cancel part of its inductive reactance and raise power-transfer capability. Not installed on this site.',
    specs: { 'Present on this site': 'No' },
  },
  reactor: {
    name: 'Reactor (Shunt Reactor)',
    category: 'Power Electronics',
    physical: true,
    description:
      'A large air-core or oil-filled inductor switched in to absorb excess reactive power (kVAR) generated by lightly-loaded long lines, preventing overvoltage.',
    specs: { Rating: '15 MVAR', Type: 'Oil-filled shunt reactor' },
  },
  'series-reactor': {
    name: 'Series Reactor',
    category: 'Power Electronics',
    physical: false,
    description: 'A reactor placed in series with a feeder to limit fault current. Not installed on this site.',
    specs: { 'Present on this site': 'No' },
  },
  'static-var-compensator': {
    name: 'Static VAR Compensator (SVC)',
    category: 'Power Electronics',
    physical: true,
    description:
      'A thyristor-controlled reactive-power device (thyristor-switched capacitors + thyristor-controlled reactors) that provides fast, continuously variable voltage support.',
    specs: { Response: '< 1 cycle', Control: 'Thyristor-based' },
  },
  statcom: {
    name: 'STATCOM',
    category: 'Power Electronics',
    physical: true,
    description:
      'A voltage-source-converter based reactive-power compensator, similar in purpose to an SVC but using IGBTs for faster, more precise response and a smaller footprint.',
    specs: { Converter: 'Voltage-source, IGBT-based' },
  },
  'facts-devices': {
    name: 'FACTS Devices',
    category: 'Power Electronics',
    physical: false,
    description:
      'Flexible AC Transmission System devices - the umbrella term for power-electronic controllers such as the SVC, STATCOM and phase-shifting transformer installed on this site.',
    specs: { 'On this site': 'SVC, STATCOM, Phase-Shifting Transformer' },
  },
  'phase-shifting-transformer': {
    name: 'Phase-Shifting Transformer',
    category: 'Power Electronics',
    physical: true,
    description:
      'A special transformer that shifts the voltage phase angle to actively control how power splits across parallel transmission paths.',
    specs: { Function: 'Active power-flow control' },
  },
  'harmonic-filter': {
    name: 'Harmonic Filter',
    category: 'Power Electronics',
    physical: true,
    description:
      'A tuned capacitor-reactor-resistor bank that absorbs harmonic currents produced by nearby power-electronic converters (SVC/STATCOM), keeping waveform distortion within limits.',
    specs: { Tuned: '5th / 7th harmonic' },
  },
  'frequency-converter': {
    name: 'Frequency Converter',
    category: 'Power Electronics',
    physical: false,
    description: 'Power-electronic equipment that converts between two AC frequencies (e.g. 50/60 Hz) for interconnecting asynchronous grids. Not present on this site.',
    specs: { 'Present on this site': 'No' },
  },
  'converter-transformer': {
    name: 'Converter Transformer',
    category: 'Power Electronics',
    physical: false,
    description: 'The special transformer that interfaces an HVDC converter to the AC busbar. Only relevant if an HVDC converter station is present, which this site does not have.',
    specs: { 'Present on this site': 'No' },
  },

  // ---------------- Step-down / distribution chain ----------------
  'step-down-transformer': {
    name: 'Step-down Transformer',
    category: 'Distribution',
    physical: true,
    description:
      'Reduces transmission voltage down to a lower level for onward distribution - the four large power transformers in the main switchyard step 220 kV down to 33 kV.',
    specs: { Rating: '50 MVA', 'Voltage ratio': '220 kV / 33 kV', Cooling: 'ONAN/ONAF' },
  },
  'distribution-substation': {
    name: 'Distribution Substation',
    category: 'Distribution',
    physical: true,
    description:
      'A smaller substation that takes sub-transmission power (33 kV) and steps it down again to the medium voltage (11 kV) used for local distribution feeders.',
    specs: { Voltage: '33 kV / 11 kV', Bays: '2' },
  },
  'ring-main-unit': {
    name: 'Ring Main Unit (RMU)',
    category: 'Distribution',
    physical: true,
    description:
      'A compact, factory-sealed switchgear cabinet used at distribution substations and along ring-fed feeders to switch and protect the 11 kV network with a much smaller footprint than an open-air bay.',
    specs: { Voltage: '11 kV', Type: 'SF6 or air, 3-way' },
  },
  feeder: {
    name: 'Feeder',
    category: 'Distribution',
    physical: true,
    description: 'A distribution circuit that carries power out from a substation to a group of consumers along a street or area.',
    specs: { Voltage: '11 kV', Conductor: 'ACSR overhead' },
  },
  recloser: {
    name: 'Recloser',
    category: 'Distribution',
    physical: true,
    description:
      'A pole-mounted automatic circuit breaker that trips on a fault, then automatically recloses a few times to clear temporary faults (like a tree branch) before locking out for a persistent one - cutting unnecessary outage time.',
    specs: { Voltage: '11 kV', 'Reclose attempts': '3, with increasing delay' },
  },
  sectionalizer: {
    name: 'Sectionalizer',
    category: 'Distribution',
    physical: true,
    description:
      'A pole-mounted switch that counts fault interruptions from an upstream recloser and opens during the dead time to isolate just the faulted section, keeping the rest of the feeder energized.',
    specs: { Voltage: '11 kV', 'Works with': 'Upstream Recloser' },
  },
  'distribution-transformer': {
    name: 'Distribution Transformer',
    category: 'Distribution',
    physical: true,
    description: 'Pole or pad-mounted transformer stepping 11 kV feeder voltage down to final low-voltage utilization level.',
    specs: { Rating: '250 kVA', 'Voltage ratio': '11 kV / 415 V' },
  },
  'service-transformer': {
    name: 'Service Transformer',
    category: 'Distribution',
    physical: true,
    description: 'The final small transformer directly serving one or a handful of consumers - functionally the same as a distribution transformer, sized for a single connection.',
    specs: { Rating: '25-63 kVA', 'Voltage ratio': '11 kV / 415 V' },
  },
  'distribution-lines': {
    name: 'Distribution Lines',
    category: 'Distribution',
    physical: true,
    description: 'Medium-voltage overhead lines carrying power from the distribution substation to pole-mounted transformers near consumers.',
    specs: { Voltage: '11 kV' },
  },
  'service-drop': {
    name: 'Service Drop',
    category: 'Distribution',
    physical: true,
    description: 'The final low-voltage cable running from a service transformer or pole to a customer’s meter and building.',
    specs: { Voltage: '415 V / 230 V' },
  },
  'grid-interconnection-point': {
    name: 'Grid Interconnection Point',
    category: 'Distribution',
    physical: false,
    description: 'The bay where the generation area ties into the main switchyard busbar (the generation-tie bay) - the point at which two parts of the network become electrically joined.',
    specs: {},
  },
  'consumer-connection-point': {
    name: 'Consumer Connection Point',
    category: 'Distribution',
    physical: false,
    description: 'The metering point (smart meter) where a customer’s wiring connects to the utility’s service drop - the legal boundary of utility responsibility.',
    specs: { 'See also': 'Smart Meter, Service Drop' },
  },

  // ---------------- Loads ----------------
  'industrial-load': {
    name: 'Industrial Load',
    category: 'Load',
    physical: true,
    description: 'A factory-type consumer with large, often three-phase motor loads and a correspondingly larger service transformer.',
    specs: { 'Typical demand': '200-2000 kW', Voltage: '415 V / 11 kV direct' },
  },
  'commercial-load': {
    name: 'Commercial Load',
    category: 'Load',
    physical: true,
    description: 'Offices, shops and similar consumers with daytime-heavy demand from lighting, HVAC and equipment.',
    specs: { 'Typical demand': '20-200 kW' },
  },
  'residential-load': {
    name: 'Residential Load',
    category: 'Load',
    physical: true,
    description: 'Household consumers with evening-peaked demand from lighting, heating/cooling and appliances.',
    specs: { 'Typical demand': '1-8 kW per home' },
  },
  'electric-vehicle-charging-station': {
    name: 'Electric Vehicle Charging Station',
    category: 'Load',
    physical: true,
    description: 'A dedicated charge point drawing significant, often fast-ramping power - a growing share of distribution-level demand.',
    specs: { Type: 'DC fast charger', Power: '60 kW' },
  },

  // ---------------- Metering ----------------
  'smart-meter': {
    name: 'Smart Meter',
    category: 'Metering',
    physical: true,
    description:
      'A digital meter that records consumption at short intervals and reports it back to the utility over a communication network, enabling remote billing, outage detection and demand response.',
    specs: { Comms: 'RF mesh / cellular', Interval: '15-60 min' },
  },
  'energy-meter': {
    name: 'Energy Meter',
    category: 'Metering',
    physical: false,
    description: 'General term for any device measuring cumulative energy (kWh) at a connection point - a Smart Meter is the modern, communicating version installed here.',
    specs: { 'See also': 'Smart Meter' },
  },

  // ---------------- Facility / physical security ----------------
  'control-center': {
    name: 'Control Center (Load Dispatch Center)',
    category: 'Facility',
    physical: true,
    description:
      'The on-site building housing SCADA workstations, protection & relay panels and the operators who monitor and switch the substation. Represented here by the Control Building.',
    specs: { Staffing: '24/7 shift operators' },
  },
  'control-room': {
    name: 'Control Room',
    category: 'Facility',
    physical: false,
    description: 'The operator workspace inside the Control Building where SCADA screens, alarms and switching controls live.',
    specs: { 'See also': 'Control Center' },
  },
  'protection-control-room': {
    name: 'Protection & Control Room',
    category: 'Facility',
    physical: false,
    description: 'A room within the Control Building dedicated to relay panels and protection engineers, kept separate from general operations.',
    specs: { 'See also': 'Protection Panels' },
  },
  'fire-protection-system': {
    name: 'Fire Protection System',
    category: 'Facility',
    physical: true,
    description: 'Hydrants, extinguishers and (for large transformers) deluge water-spray systems that protect oil-filled equipment from fire spread.',
    specs: { Coverage: 'Transformer bank, Control Building' },
  },
  'security-surveillance-system': {
    name: 'Security & Surveillance System',
    category: 'Facility',
    physical: true,
    description: 'CCTV cameras and perimeter sensors covering the fence line and gates to deter and detect intrusion at this critical infrastructure site.',
    specs: { Cameras: 'Perimeter + gate coverage' },
  },
  'weather-monitoring-station': {
    name: 'Weather Monitoring Station',
    category: 'Facility',
    physical: true,
    description:
      'On-site sensors for wind speed/direction, temperature and ambient conditions, feeding both operations and the dynamic line rating system.',
    specs: { Sensors: 'Anemometer, wind vane, thermometer' },
  },
  'weather-sensors': {
    name: 'Weather Sensors',
    category: 'Facility',
    physical: false,
    description: 'The individual sensors that make up the Weather Monitoring Station.',
    specs: { 'See also': 'Weather Monitoring Station' },
  },

  // ---------------- Communication / synchronization ----------------
  'communication-network': {
    name: 'Communication Network (Fiber/PLC/Radio)',
    category: 'Communication',
    physical: true,
    description:
      'The microwave/fiber link carrying SCADA, protection signaling and voice traffic between this site and the control center, represented by the roof-mounted antenna mast.',
    specs: { Primary: 'OPGW fiber', Backup: 'Microwave radio' },
  },
  'gps-time-synchronization': {
    name: 'GPS Time Synchronization',
    category: 'Communication',
    physical: true,
    description:
      'A GPS receiver that distributes a common, highly accurate time reference to relays, fault recorders and PMUs so events across the grid can be compared and ordered precisely.',
    specs: { Accuracy: '± 1 µs', Protocol: 'IRIG-B / PTP' },
  },
  'phasor-measurement-unit': {
    name: 'Phasor Measurement Unit (PMU)',
    category: 'Communication',
    physical: true,
    description:
      'A GPS-synchronized device that measures voltage/current phasors many times per second, giving wide-area visibility of grid stability in near real time.',
    specs: { Rate: '50 samples/sec', Sync: 'GPS time-stamped' },
  },
  'wide-area-monitoring-system': {
    name: 'Wide Area Monitoring System (WAMS)',
    category: 'Communication',
    physical: false,
    description: 'The network of PMUs across the grid plus the software that visualizes their synchronized measurements for system-wide stability monitoring.',
    specs: { 'See also': 'Phasor Measurement Unit' },
  },

  // ---------------- Dispatch hierarchy (all software/organizational) ----------------
  'regional-load-dispatch-center': {
    name: 'Regional Load Dispatch Center (RLDC)',
    category: 'Grid Operations',
    physical: false,
    description: 'Coordinates grid operation and power scheduling across a multi-state region, sitting above individual state dispatch centers.',
    specs: { Level: 'Regional' },
  },
  'state-load-dispatch-center': {
    name: 'State Load Dispatch Center (SLDC)',
    category: 'Grid Operations',
    physical: false,
    description: 'Operates and monitors the transmission grid within a single state, dispatching generation and instructing this substation on switching operations.',
    specs: { Level: 'State' },
  },
  'national-load-dispatch-center': {
    name: 'National Load Dispatch Center (NLDC)',
    category: 'Grid Operations',
    physical: false,
    description: 'Apex body monitoring national grid frequency and inter-regional power flow, at the top of the dispatch hierarchy.',
    specs: { Level: 'National' },
  },

  // ---------------- Software systems (all housed logically in the Control Building) ----------------
  'scada-system': {
    name: 'SCADA System',
    category: 'Software & Systems',
    physical: false,
    description: 'Supervisory Control and Data Acquisition - the core software that lets operators remotely monitor every breaker/isolator status and issue open/close commands from the control room.',
    specs: { Housed: 'Control Building' },
  },
  'energy-management-system': {
    name: 'Energy Management System (EMS)',
    category: 'Software & Systems',
    physical: false,
    description: 'Transmission-level software for state estimation, contingency analysis and optimal generation dispatch, sitting above SCADA.',
    specs: { Housed: 'Control Building / SLDC' },
  },
  'distribution-management-system': {
    name: 'Distribution Management System (DMS)',
    category: 'Software & Systems',
    physical: false,
    description: 'The distribution-side counterpart of an EMS: manages feeder switching, voltage/VAR optimization and fault-location on the 11 kV network.',
    specs: { Housed: 'Distribution Substation control cubicle' },
  },
  'outage-management-system': {
    name: 'Outage Management System (OMS)',
    category: 'Software & Systems',
    physical: false,
    description: 'Correlates smart-meter and SCADA alarms with the network model to predict outage extent and prioritize restoration crews.',
    specs: { Integrates: 'Smart Meters, SCADA, GIS' },
  },
  'automatic-generation-control': {
    name: 'Automatic Generation Control (AGC)',
    category: 'Software & Systems',
    physical: false,
    description: 'Automatically trims generator output every few seconds to hold system frequency at 50/60 Hz and keep scheduled tie-line flows on target.',
    specs: {},
  },
  'voltage-regulation-system': {
    name: 'Voltage Regulation System',
    category: 'Software & Systems',
    physical: false,
    description: 'Coordinates transformer on-load tap changers, capacitor banks and SVC/STATCOM to keep bus voltages inside their operating band.',
    specs: {},
  },
  'power-quality-monitoring-system': {
    name: 'Power Quality Monitoring System',
    category: 'Software & Systems',
    physical: false,
    description: 'Continuously tracks harmonics, flicker and voltage sags/swells across the network against grid-code limits.',
    specs: {},
  },
  'power-quality-analyzer': {
    name: 'Power Quality Analyzer',
    category: 'Software & Systems',
    physical: false,
    description: 'The instrument-level device (often built into relays or feeder meters) that performs the raw power-quality measurements.',
    specs: { 'See also': 'Power Quality Monitoring System' },
  },
  'frequency-monitoring-system': {
    name: 'Frequency Monitoring System',
    category: 'Software & Systems',
    physical: false,
    description: 'Tracks grid frequency continuously and alarms operators (and triggers AGC / load shedding) if it drifts outside safe limits.',
    specs: {},
  },
  'transformer-oil-monitoring-system': {
    name: 'Transformer Oil Monitoring System',
    category: 'Software & Systems',
    physical: false,
    description: 'Online dissolved-gas-analysis sensors on the power transformers that detect early signs of internal faults from gases dissolved in the insulating oil.',
    specs: { Attached: 'Step-down / Step-up Transformers' },
  },
  'condition-monitoring-sensors': {
    name: 'Condition Monitoring Sensors',
    category: 'Software & Systems',
    physical: false,
    description: 'Vibration, temperature and partial-discharge sensors across breakers and transformers feeding predictive-maintenance software.',
    specs: {},
  },
  'load-forecasting-system': {
    name: 'Load Forecasting System',
    category: 'Software & Systems',
    physical: false,
    description: 'Statistical/ML software predicting near-term demand from weather and historical load, used to plan generation dispatch.',
    specs: {},
  },
  'demand-response-system': {
    name: 'Demand Response System',
    category: 'Software & Systems',
    physical: false,
    description: 'Signals large consumers or smart appliances to shed or shift load during peak periods or emergencies, in exchange for incentives.',
    specs: {},
  },
  'grid-cybersecurity-system': {
    name: 'Grid Cybersecurity System',
    category: 'Software & Systems',
    physical: false,
    description: 'Firewalls, network segmentation and intrusion detection protecting SCADA/EMS systems from cyber threats, per standards such as NERC-CIP.',
    specs: {},
  },
  'asset-management-system': {
    name: 'Asset Management System',
    category: 'Software & Systems',
    physical: false,
    description: 'The database of record for every physical asset on this site - install date, ratings, test history - used to plan lifecycle replacement.',
    specs: {},
  },
  'asset-registry': {
    name: 'Asset Registry',
    category: 'Software & Systems',
    physical: false,
    description: 'The underlying inventory/database that the Asset Management System is built on.',
    specs: { 'See also': 'Asset Management System' },
  },
  'maintenance-management-system': {
    name: 'Maintenance Management System',
    category: 'Software & Systems',
    physical: false,
    description: 'Schedules and tracks preventive and corrective maintenance work orders for every asset on site.',
    specs: {},
  },
  'maintenance-crew-management-system': {
    name: 'Maintenance Crew Management System',
    category: 'Software & Systems',
    physical: false,
    description: 'Dispatches and tracks field crews responding to maintenance work orders and outage restoration.',
    specs: {},
  },
  'emergency-restoration-system': {
    name: 'Emergency Restoration System',
    category: 'Software & Systems',
    physical: false,
    description: 'Pre-planned procedures and mobile equipment (transportable transformers, temporary towers) for rapidly restoring supply after major damage.',
    specs: {},
  },
  'data-historian': {
    name: 'Data Historian',
    category: 'Software & Systems',
    physical: false,
    description: 'A time-series database archiving every SCADA measurement for trend analysis, reporting and post-event investigation.',
    specs: {},
  },
  'market-management-system': {
    name: 'Market Management System',
    category: 'Software & Systems',
    physical: false,
    description: 'Runs the wholesale electricity market - bid collection, unit commitment and settlement - at the regional/national dispatch level.',
    specs: {},
  },
  'energy-trading-platform': {
    name: 'Energy Trading Platform',
    category: 'Software & Systems',
    physical: false,
    description: 'Software used by generators and utilities to buy/sell energy and capacity in day-ahead and real-time markets.',
    specs: {},
  },
  'ancillary-services-system': {
    name: 'Ancillary Services System',
    category: 'Software & Systems',
    physical: false,
    description: 'Procures and dispatches grid-support services such as frequency regulation, spinning reserve and voltage support from qualified providers.',
    specs: {},
  },
  'remote-terminal-unit': {
    name: 'Remote Terminal Unit (RTU)',
    category: 'Software & Systems',
    physical: true,
    description: 'The field device that gathers breaker/isolator status and analog measurements on site and reports them to the SCADA master station.',
    specs: { Protocol: 'IEC 61850 / DNP3', Housed: 'Beside Control Building' },
  },
  'intelligent-electronic-device': {
    name: 'Intelligent Electronic Device (IED)',
    category: 'Software & Systems',
    physical: false,
    description: 'A modern microprocessor-based relay or meter that combines protection, control and measurement in one digital device, communicating over IEC 61850.',
    specs: { 'See also': 'Protection Panels, RTU' },
  },
  'gateway-controller': {
    name: 'Gateway Controller',
    category: 'Software & Systems',
    physical: false,
    description: 'Protocol-translating device that lets legacy IEDs and newer IEC 61850 devices all report into the same SCADA system.',
    specs: {},
  },
  'edge-computing-unit': {
    name: 'Edge Computing Unit',
    category: 'Software & Systems',
    physical: false,
    description: 'On-site compute that runs analytics (e.g. this digital twin’s data feed) close to the equipment instead of waiting on a round trip to the cloud.',
    specs: {},
  },
  'ai-analytics-platform': {
    name: 'AI Analytics Platform',
    category: 'Software & Systems',
    physical: false,
    description: 'Machine-learning models trained on historian data to flag anomalies, forecast load and predict equipment failures before they happen.',
    specs: {},
  },
  'digital-twin-platform': {
    name: 'Digital Twin Platform',
    category: 'Software & Systems',
    physical: false,
    description: 'The 3D, interactive model of this substation you are looking at right now - CAMEX 3D Twin - kept in sync with the real asset for visualization, training and planning.',
    specs: { 'This app': 'CAMEX 3D Twin' },
  },
  'gis-mapping-system': {
    name: 'GIS Mapping System',
    category: 'Software & Systems',
    physical: false,
    description: 'Geographic Information System software that maps every pole, line and substation to real-world coordinates for planning and outage response (not to be confused with Gas-Insulated Switchgear, which shares the GIS acronym).',
    specs: {},
  },
}

export const CATALOG = C

export function getCatalogEntry(id) {
  return C[id] ?? null
}

export function catalogList() {
  return Object.entries(C).map(([id, v]) => ({ id, ...v }))
}
