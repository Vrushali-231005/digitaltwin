export const SECTOR_CATEGORIES = [
  { id: 'all', label: 'All Industries', icon: 'All' },
  { id: 'infrastructure', label: 'Infrastructure', icon: 'Infrastructure' },
  { id: 'smart-facilities', label: 'Smart Facilities', icon: 'Facilities' },
  { id: 'utilities', label: 'Utilities', icon: 'Utilities' }
];

export const SECTORS = [
  {
    id: 'gis-geospatial',
    title: 'GIS (Geospatial)',
    category: 'infrastructure',
    shortDesc: 'Visualize spatial data, terrain, and assets with geographic intelligence.',
    longDesc: 'Our GIS digital twins aggregate topographical maps, satellite imagery, and municipal zoning data into an immersive 3D canvas. Urban developers and spatial planners use this geographic coordinate synchronization to map district pipelines, verify property layouts, and run elevation stress simulations in real time.',
    image: '/images/home/GIS_home.webp',
    iconName: 'Globe',
    metrics: [
      { label: 'Spatial Latency', value: '<50ms' },
      { label: 'Layer Ingestion', value: 'Instant' },
      { label: 'GIS Coordinate Sync', value: '100%' }
    ]
  },
  {
    id: 'bridges-structures',
    title: 'Bridges & Structures',
    category: 'infrastructure',
    shortDesc: 'Track structural health, detect anomalies, and extend asset life.',
    longDesc: 'By reading IoT strain gauges, vibration sensors, and load cells distributed across bridges, overpasses, and high-rise foundations, this twin warns operators of structural degradation and sub-millimeter shift anomalies, allowing teams to coordinate off-peak maintenance beforehand.',
    image: '/images/home/Bridge&Structure_home.webp',
    iconName: 'Bridge',
    metrics: [
      { label: 'Structural Safety Log', value: '100%' },
      { label: 'Unscheduled Repairs', value: '-30%' },
      { label: 'Life Extension', value: '+8 Years' }
    ]
  },
  {
    id: 'airports',
    title: 'Airports',
    category: 'infrastructure',
    shortDesc: 'Optimize operations, manage assets, and enhance passenger...',
    longDesc: 'Create a live 3D dashboard of passenger queues, baggage conveyors, and terminal jetway telemetry. Control rooms use the model to predict corridor congestion half an hour in advance, optimizing staff positioning and gate operations.',
    image: '/images/home/Airpots_home.webp',
    iconName: 'Plane',
    metrics: [
      { label: 'Queue Bottle-necks', value: '-22%' },
      { label: 'Gate Allocation Prep', value: '5 Min' },
      { label: 'Passenger Flow Speed', value: '+15%' }
    ]
  },
  {
    id: 'ports-maritime',
    title: 'Ports & Maritime',
    category: 'infrastructure',
    shortDesc: 'Improve cargo flow, asset utilization, and port operations.',
    longDesc: 'Optimize crane scheduling, vessel docking timelines, and cargo yard container placement. By running predictive docking models, the twin helps port authorities speed up vessel loading and unloading sequences.',
    image: '/images/home/Ports&Maritime_home.webp',
    iconName: 'Anchor',
    metrics: [
      { label: 'Crane Cycle Count', value: '+14%' },
      { label: 'Vessel Cargo Time', value: '-12%' },
      { label: 'Fulfillment Speed', value: '+20%' }
    ]
  },
  {
    id: 'retail-centers',
    title: 'Retail Centers',
    category: 'smart-facilities',
    shortDesc: 'Manage multi-tenant operations with data-driven insights.',
    longDesc: 'Map shopper flows, checkout queue times, and promotional area density. Let layout planners simulate different display placements, increasing retail sales yields while avoiding aisle bottlenecks.',
    image: '/images/home/RetailsCenters_home.webp',
    iconName: 'ShoppingBag',
    metrics: [
      { label: 'Shopper Conversions', value: '+18%' },
      { label: 'Aisle Bottlenecks', value: '-35%' },
      { label: 'Fulfillment Velocity', value: '+12%' }
    ]
  },
  {
    id: 'hospital',
    title: 'Hospital',
    category: 'smart-facilities',
    shortDesc: 'Optimize patient flow, resource management, and facility operations.',
    longDesc: 'Track live ventilator usage, bed capacity status, and medical machinery coordinates. Real-time patient flow maps help emergency triage staff optimize wait times and isolate airborne rooms quickly.',
    image: '/images/home/Hospitals_home.webp',
    iconName: 'Heart',
    metrics: [
      { label: 'Triage Waiting time', value: '-25%' },
      { label: 'Device Location Sync', value: 'Under 10s' },
      { label: 'Bed Capacity Optimization', value: '+30%' }
    ]
  },
  {
    id: 'warehouse',
    title: 'Warehouse',
    category: 'smart-facilities',
    shortDesc: 'Optimize logistics flow, inventory management, and automated...',
    longDesc: 'Manage robotic paths, warehouse slot sequencing, and automated guided vehicles (AGVs) in real time. Predict and resolve AGV path conflicts to keep fulfillment lines running at peak speed.',
    image: '/images/home/Warehouse_home.webp',
    iconName: 'Cpu',
    metrics: [
      { label: 'Picking Performance', value: '+22%' },
      { label: 'AGV Path Errors', value: 'Zero' },
      { label: 'Fulfillment Costs', value: '-15%' }
    ]
  },
  {
    id: 'mega-malls',
    title: 'Mega Malls & Mixed-Use',
    category: 'smart-facilities',
    shortDesc: 'Gain complete visibility and control over complex retail destinations.',
    longDesc: 'Co-ordinate HVAC draw, safety sensors, multi-level foot traffic, and parking structures under one screen. Simulate extreme weather thermal drafts to manage peak electrical load parameters.',
    image: '/images/home/MegaMalls_home.webp',
    iconName: 'Layers',
    metrics: [
      { label: 'Power Consumption', value: '-18%' },
      { label: 'Parking Flow Index', value: '+25%' },
      { label: 'Air Circulation Rating', value: '99.9%' }
    ]
  },
  {
    id: 'oil-gas',
    title: 'Oil & Gas',
    category: 'utilities',
    shortDesc: 'Monitor pipelines, refineries, and process facilities.',
    longDesc: 'Overlay pressure points, flow latency, and chemical compositions on structural pipe meshes. Operators simulate shutoff valves and emergency leaks safely within a digital model sandbox.',
    image: '/images/home/Oil&Gas_home.webp',
    iconName: 'Flame',
    metrics: [
      { label: 'Safety Log Scans', value: 'Instant' },
      { label: 'Pipeline Leak Warning', value: '<3 Sec' },
      { label: 'Downtime Incidents', value: '-40%' }
    ]
  },
  {
    id: 'water-utilities',
    title: 'Water Utilities',
    category: 'utilities',
    shortDesc: 'Optimize water treatment and distribution with real-time insights.',
    longDesc: 'Track district flow valves, filtration pumps, and reservoir volumes. Sensor patterns pinpoint pipeline leakage before water losses break limits or impact regional pressure grids.',
    image: '/images/home/Waterutilities_home.webp',
    iconName: 'Droplet',
    metrics: [
      { label: 'Leak Pinpoint Accuracy', value: '5 Meters' },
      { label: 'Unaccounted Water Lost', value: '-30%' },
      { label: 'Filtration Efficiency', value: '+12%' }
    ]
  },
  {
    id: 'gas-distribution',
    title: 'Gas Distribution',
    category: 'utilities',
    shortDesc: 'Detect leaks, balance supply, and ensure network safety.',
    longDesc: 'Run real-time pressure flows and gas compression models across city lines. Sensor algorithms spot small leaks and coordinate valve shutoffs to keep local neighborhoods safe.',
    image: '/images/home/GasDistribution_home.webp',
    iconName: 'Wind',
    metrics: [
      { label: 'Pressure Balance Rate', value: '99.9%' },
      { label: 'Valve Alert Latency', value: '<2s' },
      { label: 'System Compliance', value: '100%' }
    ]
  },
  {
    id: 'electric-grid',
    title: 'Electric Grid',
    category: 'utilities',
    shortDesc: 'Optimize power distribution and improve grid reliability.',
    longDesc: 'Track wind-farm load, substation heat indexes, and grid battery levels. Balance fluctuating green power inputs automatically, averting grid blackouts and brownouts.',
    image: '/images/home/ElectricGrid_home.webp',
    iconName: 'Zap',
    metrics: [
      { label: 'Grid Restoral Speed', value: '3x Faster' },
      { label: 'Transformer Lifespan', value: '+4 Years' },
      { label: 'Load Balancer Latency', value: '<10ms' }
    ]
  },
  {
    id: 'water-chiller',
    title: 'Water Chiller Plant',
    category: 'utilities',
    shortDesc: 'Monitor chillers and cooling towers to cut energy use.',
    longDesc: 'Track chilled water temperatures, pump flow and compressor load in a live 3D plant view. Operators spot efficiency drift early and test chiller sequencing before changing it on site.',
    image: '/images/home/Waterutilities_home.webp',
    iconName: 'Droplet',
    metrics: [
      { label: 'Energy Use', value: '-15%' },
      { label: 'Unplanned Downtime', value: '-25%' },
      { label: 'Cooling Efficiency', value: '+12%' }
    ]
  }

];

export const CASE_STUDIES = [
  {
    id: 'smart-retail-mall',
    title: 'Smart Retail Mall',
    shortDesc: 'Optimized operations and enhanced visitor experience with a real-time digital twin.',
    image: '/Images/home/Mall_casestudy.webp',
    stats: [
      { label: 'Visitor Engagement', value: '+18%' },
      { label: 'Occupancy Accuracy', value: '99.8%' },
      { label: 'Fulfillment Speed', value: '+15%' }
    ],
    checkmarks: [
      '18% increase in visitor engagement',
      'Real-time occupancy monitoring'
    ],
    challenge: 'A massive shopping mall needed to manage pedestrian flows, optimize layout values, and reduce electrical lighting load in under-utilized zones.',
    solution: 'We deployed a high-resolution 3D spatial twin overlaying pedestrian cameras and temperature nodes. Store managers test promotional zones and coordinate ventilation levels based on occupancy.',
    results: 'Visitor engagement rose by 18% as store positions were optimized, while district utilities reported immediate energy cost savings.'
  },
  {
    id: 'airport-digital-twin',
    title: 'Airport Digital Twin',
    shortDesc: 'Improved operational efficiency and passenger flow across the entire airport ecosystem.',
    image: '/Images/home/Airport_casestudy.webp',
    stats: [
      { label: 'Passenger Flow Rate', value: '+24%' },
      { label: 'Turnaround Latency', value: '-12%' },
      { label: 'Bag Routing Accuracy', value: '99.9%' }
    ],
    checkmarks: [
      'Improved passenger flow',
      'Asset monitoring and management'
    ],
    challenge: 'An international airport experienced significant passenger queue congestion and flight gate turnaround delays.',
    solution: 'We modeled terminal checkpoints and runways into a 3D control room. Predictive scheduling allocates gate priorities and alerts staff of upcoming terminal bottlenecks.',
    results: 'Queue wait times fell while average aircraft gate-to-runway turnaround efficiency gained 12%.'
  },
  {
    id: 'smart-city-platform',
    title: 'Smart City Platform',
    shortDesc: 'Built a comprehensive digital twin to optimize infrastructure and citizen services.',
    image: '/Images/home/Smartcity_casestudy.webp',
    stats: [
      { label: 'Commute Time Drop', value: '15%' },
      { label: 'Co2 Emitted', value: '-11%' },
      { label: 'Emergency Prep', value: '+25%' }
    ],
    checkmarks: [
      'Traffic optimization',
      'Emergency response modeling'
    ],
    challenge: 'Urban congestion and siloed air quality reporting made dynamic city lighting and grid scheduling impossible.',
    solution: 'We built a centralized GIS twin connecting loop sensors, street cameras, and emergency services pipelines.',
    results: 'Commuters saved minutes per route while energy draws for street grids dropped through adaptive lighting.'
  },
  {
    id: 'geospatial-intelligence',
    title: 'Geospatial Intelligence',
    shortDesc: 'Map and manage complex regional landscapes with high-fidelity topographic and satellite integration.',
    image: '/Images/home/Geospacial_casestudy.webp',
    stats: [
      { label: 'GIS Terrain Precision', value: 'Millimetric' },
      { label: 'Layer Ingestion', value: 'Instant' },
      { label: 'Asset Search Latency', value: '-90%' }
    ],
    checkmarks: [
      'Terrain & mapping analytics',
      'Infrastructure connectivity'
    ],
    challenge: 'A regional development authority struggled with coordinating geological safety assessments with active infrastructure logs.',
    solution: 'We synced LiDAR topographic elevations, cadastral files, and drone footage to map the region in a searchable 3D browser view.',
    results: 'Structural planning and environment safety audits are processed 5x faster with complete spatial accuracy.'
  },
  {
    id: 'public-health-twin',
    title: 'Public Health Twin',
    shortDesc: 'Monitor community wellness, track disease prevalence, and analyze health behaviors with precision.',
    image: '/Images/home/Publichelth_casestudy.webp',
    stats: [
      { label: 'Triage Waiting Time', value: '-28%' },
      { label: 'Pathogen Scan Speed', value: 'Realtime' },
      { label: 'Equipment Search', value: '-85%' }
    ],
    checkmarks: [
      'Real-time health monitoring',
      'Pathogen spread analysis'
    ],
    challenge: 'Hospitals faced difficulties tracking infectious spreads and equipment logs under emergency conditions.',
    solution: 'We deployed a building sensor twin tracking ventilation pressure gaps, ward occupancy patterns, and mobile medical hardware paths.',
    results: 'Clinical flow speeds rose by 28% while air sanitation parameters stayed at a guaranteed 99.9% compliance.'
  },
  {
    id: 'ecosystem-twin',
    title: 'EcoSystem Twin',
    shortDesc: 'Optimize environmental protection through real-time monitoring of air, water, and biodiversity data.',
    image: '/Images/home/Ecosystem_casestudy.webp',
    stats: [
      { label: 'Air & Water Scans', value: '24/7' },
      { label: 'Irrigation Water saved', value: '42%' },
      { label: 'Soil Health Score', value: '+20%' }
    ],
    checkmarks: [
      'Air & water quality tracking',
      'Biodiversity preservation'
    ],
    challenge: 'A national park and nature preserve needed to monitor microclimates, verify stream levels, and protect rare animal pathways.',
    solution: 'We mapped water currents, soil moisture points, and animal movement radar triggers to model carbon cycles and water flow.',
    results: 'Resource management saves 42% on irrigation water by target-watering zones only when verified dry.'
  }
];
