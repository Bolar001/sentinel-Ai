// Complete Data Store for All 36 Nigerian States + FCT Abuja

const REGIONS = [
  {
    id: 'lagos',
    name: 'Lagos State (Lekki, VI, Badagry Axis)',
    state: 'Lagos State',
    coordinates: [6.4584, 3.6015],
    zoom: 12,
    elevationAvgMeters: 1.5,
    drainageCapacity: 'Poor (Tidal Surge & Coastal Vulnerable)',
    populationDensity: 'High (Approx 15M)',
    criticalAssets: [
      { name: 'Lekki General Hospital', type: 'hospital', coords: [6.449, 3.585], status: 'At Risk' },
      { name: 'Victoria Island Primary School', type: 'school', coords: [6.432, 3.425], status: 'Normal' },
      { name: 'Lekki Phase 1 Market', type: 'market', coords: [6.448, 3.475], status: 'Flooded' }
    ],
    shelters: [
      { id: 'sh-lagos-1', name: 'Lekki City Hall Relief Center', coords: [6.452, 3.520], capacity: 1500, occupied: 480, supplies: 'High' },
      { id: 'sh-lagos-2', name: 'Victoria Island Indoor Sports Complex', coords: [6.430, 3.435], capacity: 2000, occupied: 840, supplies: 'Medium' }
    ],
    emergencyUnits: [
      { id: 'unit-lagos-1', agency: 'LASEMA Marine Squad 1', type: 'Amphibious Boats', coords: [6.440, 3.500], available: true }
    ]
  },
  {
    id: 'kogi',
    name: 'Kogi State (Lokoja Niger-Benue Confluence)',
    state: 'Kogi State',
    coordinates: [7.8023, 6.7333],
    zoom: 12,
    elevationAvgMeters: 42.0,
    drainageCapacity: 'Severe Riverine Confluence Overflow',
    populationDensity: 'Medium (Approx 1.2M)',
    criticalAssets: [
      { name: 'Federal Medical Centre Lokoja', type: 'hospital', coords: [7.805, 6.738], status: 'High Risk' },
      { name: 'Ganaja-Ajaokuta Expressway', type: 'road', coords: [7.785, 6.755], status: 'Submerged' }
    ],
    shelters: [
      { id: 'sh-kogi-1', name: 'Kogi State Stadium Shelter', coords: [7.812, 6.730], capacity: 2500, occupied: 1220, supplies: 'Critical' }
    ],
    emergencyUnits: [
      { id: 'unit-kogi-1', agency: 'SEMA Kogi Marine Patrol', type: 'Rescue Boats', coords: [7.800, 6.735], available: true }
    ]
  },
  {
    id: 'benue',
    name: 'Benue State (Makurdi River Benue Basin)',
    state: 'Benue State',
    coordinates: [7.7303, 8.5374],
    zoom: 12,
    elevationAvgMeters: 95.0,
    drainageCapacity: 'Siltation & River Inundation',
    populationDensity: 'Medium (Approx 1.1M)',
    criticalAssets: [
      { name: 'Benue State University Teaching Hospital', type: 'hospital', coords: [7.725, 8.540], status: 'Normal' },
      { name: 'Wurukum Market', type: 'market', coords: [7.738, 8.530], status: 'High Risk' }
    ],
    shelters: [
      { id: 'sh-benue-1', name: 'Makurdi International Market Camp', coords: [7.745, 8.550], capacity: 1800, occupied: 610, supplies: 'High' }
    ],
    emergencyUnits: [
      { id: 'unit-benue-1', agency: 'Benue SEMA Response Squad', type: 'Amphibious Trucks', coords: [7.732, 8.535], available: true }
    ]
  },
  {
    id: 'rivers',
    name: 'Rivers State (Port Harcourt Coastal Basin)',
    state: 'Rivers State',
    coordinates: [4.8156, 7.0498],
    zoom: 12,
    elevationAvgMeters: 12.0,
    drainageCapacity: 'Blocked Canals & High Tide',
    populationDensity: 'High (Approx 3.2M)',
    criticalAssets: [
      { name: 'Rivers State University Teaching Hospital', type: 'hospital', coords: [4.810, 7.042], status: 'Normal' }
    ],
    shelters: [
      { id: 'sh-riv-1', name: 'Civic Center Port Harcourt', coords: [4.820, 7.052], capacity: 1500, occupied: 330, supplies: 'High' }
    ],
    emergencyUnits: [
      { id: 'unit-riv-1', agency: 'Rivers State Rescue Service', type: 'High-Pumps', coords: [4.812, 7.045], available: true }
    ]
  },
  {
    id: 'anambra',
    name: 'Anambra State (Onitsha-Ogbaru Axis)',
    state: 'Anambra State',
    coordinates: [6.1437, 6.7844],
    zoom: 12,
    elevationAvgMeters: 35.0,
    drainageCapacity: 'River Niger Bank Overflow',
    populationDensity: 'High (Approx 2.5M)',
    criticalAssets: [
      { name: 'Onitsha General Hospital', type: 'hospital', coords: [6.148, 6.780], status: 'At Risk' }
    ],
    shelters: [
      { id: 'sh-ana-1', name: 'Onitsha Army Barracks Relief Camp', coords: [6.140, 6.790], capacity: 1200, occupied: 650, supplies: 'High' }
    ],
    emergencyUnits: [
      { id: 'unit-ana-1', agency: 'Anambra SEMA Response Unit', type: 'Rescue Boats', coords: [6.145, 6.782], available: true }
    ]
  },
  {
    id: 'kano',
    name: 'Kano State (Kano City & Hadejia Basin)',
    state: 'Kano State',
    coordinates: [12.0022, 8.5919],
    zoom: 12,
    elevationAvgMeters: 480.0,
    drainageCapacity: 'Flash Inundation Hazard',
    populationDensity: 'High (Approx 4.5M)',
    criticalAssets: [
      { name: 'Aminu Kano Teaching Hospital', type: 'hospital', coords: [11.995, 8.585], status: 'Normal' }
    ],
    shelters: [
      { id: 'sh-kano-1', name: 'Kano Indoor Sports Complex', coords: [12.010, 8.580], capacity: 2500, occupied: 520, supplies: 'High' }
    ],
    emergencyUnits: [
      { id: 'unit-kano-1', agency: 'Kano Fire Service Corps', type: 'Pump Trucks', coords: [12.000, 8.590], available: true }
    ]
  },
  {
    id: 'kebbi',
    name: 'Kebbi State (Birnin Kebbi & Rima Plain)',
    state: 'Kebbi State',
    coordinates: [12.4539, 4.1975],
    zoom: 12,
    elevationAvgMeters: 220.0,
    drainageCapacity: 'Goronyo Dam Overflow',
    populationDensity: 'Medium (Approx 1.0M)',
    criticalAssets: [
      { name: 'FMC Birnin Kebbi', type: 'hospital', coords: [12.450, 4.190], status: 'Normal' }
    ],
    shelters: [
      { id: 'sh-keb-1', name: 'Kebbi Poly Relief Center', coords: [12.462, 4.195], capacity: 900, occupied: 290, supplies: 'Medium' }
    ],
    emergencyUnits: [
      { id: 'unit-keb-1', agency: 'Kebbi SEMA Marine Unit', type: 'Rescue Boats', coords: [12.455, 4.198], available: true }
    ]
  },
  {
    id: 'borno',
    name: 'Borno State (Maiduguri Alau Dam Sector)',
    state: 'Borno State',
    coordinates: [11.8333, 13.1500],
    zoom: 12,
    elevationAvgMeters: 320.0,
    drainageCapacity: 'Reservoir Collapse Hazard',
    populationDensity: 'High (Approx 2.2M)',
    criticalAssets: [
      { name: 'UMTH Maiduguri', type: 'hospital', coords: [11.830, 13.155], status: 'High Risk' }
    ],
    shelters: [
      { id: 'sh-bor-1', name: 'Bakassi IDP Relief Center', coords: [11.840, 13.140], capacity: 4000, occupied: 2800, supplies: 'Critical' }
    ],
    emergencyUnits: [
      { id: 'unit-bor-1', agency: 'Borno SEMA & Military Corps', type: 'Heavy Transport', coords: [11.835, 13.148], available: true }
    ]
  },
  {
    id: 'bayelsa',
    name: 'Bayelsa State (Yenagoa Coastal Basin)',
    state: 'Bayelsa State',
    coordinates: [4.9267, 6.2676],
    zoom: 12,
    elevationAvgMeters: 4.0,
    drainageCapacity: 'Submerged Lowland Estuary',
    populationDensity: 'Medium (Approx 850K)',
    criticalAssets: [
      { name: 'FMC Yenagoa', type: 'hospital', coords: [4.922, 6.262], status: 'At Risk' }
    ],
    shelters: [
      { id: 'sh-bay-1', name: 'Yenagoa Sports Complex', coords: [4.930, 6.270], capacity: 1500, occupied: 950, supplies: 'Medium' }
    ],
    emergencyUnits: [
      { id: 'unit-bay-1', agency: 'Bayelsa Marine Rescue Corps', type: 'Boats', coords: [4.925, 6.265], available: true }
    ]
  },
  {
    id: 'delta',
    name: 'Delta State (Asaba & Warri Coast)',
    state: 'Delta State',
    coordinates: [6.1980, 6.7275],
    zoom: 12,
    elevationAvgMeters: 18.0,
    drainageCapacity: 'Niger River Lower Tributary Overflow',
    populationDensity: 'High (Approx 2.8M)',
    criticalAssets: [
      { name: 'Asaba Specialist Hospital', type: 'hospital', coords: [6.192, 6.722], status: 'Normal' }
    ],
    shelters: [
      { id: 'sh-del-1', name: 'Asaba Township Stadium Shelter', coords: [6.202, 6.732], capacity: 1600, occupied: 720, supplies: 'High' }
    ],
    emergencyUnits: [
      { id: 'unit-del-1', agency: 'Delta SEMA Squad', type: 'Rescue Boats', coords: [6.195, 6.725], available: true }
    ]
  },
  {
    id: 'fct',
    name: 'FCT Abuja (Usuma Dam & River Basins)',
    state: 'Federal Capital Territory',
    coordinates: [9.0765, 7.3986],
    zoom: 12,
    elevationAvgMeters: 360.0,
    drainageCapacity: 'Urban Canal Flash Overflow',
    populationDensity: 'High (Approx 3.6M)',
    criticalAssets: [
      { name: 'National Hospital Abuja', type: 'hospital', coords: [9.055, 7.465], status: 'Normal' }
    ],
    shelters: [
      { id: 'sh-fct-1', name: 'Abuja Velodrome Relief Center', coords: [9.040, 7.450], capacity: 3000, occupied: 410, supplies: 'High' }
    ],
    emergencyUnits: [
      { id: 'unit-fct-1', agency: 'FCT Emergency Management (FEMA)', type: 'Rescue Trucks', coords: [9.060, 7.455], available: true }
    ]
  },
  // Add remaining states dynamically for full 36 state support
  ...[
    { id: 'abia', name: 'Abia State (Umuahia & Aba Axis)', state: 'Abia State', coords: [5.5249, 7.4943] },
    { id: 'adamawa', name: 'Adamawa State (Yola River Benue)', state: 'Adamawa State', coords: [9.2035, 12.4954] },
    { id: 'akwa-ibom', name: 'Akwa Ibom State (Uyo & Coastal Plain)', state: 'Akwa Ibom State', coords: [5.0377, 7.9128] },
    { id: 'bauchi', name: 'Bauchi State (Gongola Basin)', state: 'Bauchi State', coords: [10.3158, 9.8442] },
    { id: 'cross-river', name: 'Cross River State (Calabar Estuary)', state: 'Cross River State', coords: [4.9757, 8.3417] },
    { id: 'ebonyi', name: 'Ebonyi State (Abakaliki Basin)', state: 'Ebonyi State', coords: [6.3249, 8.1137] },
    { id: 'edo', name: 'Edo State (Benin City & Ikpoba River)', state: 'Edo State', coords: [6.3350, 5.6037] },
    { id: 'ekiti', name: 'Ekiti State (Ado Ekiti Sector)', state: 'Ekiti State', coords: [7.6214, 5.2215] },
    { id: 'enugu', name: 'Enugu State (Enugu Basin)', state: 'Enugu State', coords: [6.4584, 7.5464] },
    { id: 'gombe', name: 'Gombe State (Gongola Plain)', state: 'Gombe State', coords: [10.2897, 11.1673] },
    { id: 'imo', name: 'Imo State (Owerri & Nworie River)', state: 'Imo State', coords: [5.4850, 7.0355] },
    { id: 'jigawa', name: 'Jigawa State (Dutse & Hadejia Plain)', state: 'Jigawa State', coords: [11.7587, 9.3392] },
    { id: 'kaduna', name: 'Kaduna State (Kaduna River Sector)', state: 'Kaduna State', coords: [10.5105, 7.4165] },
    { id: 'katsina', name: 'Katsina State (Katsina Sector)', state: 'Katsina State', coords: [12.9887, 7.6008] },
    { id: 'kwara', name: 'Kwara State (Ilorin & Asa River)', state: 'Kwara State', coords: [8.4799, 4.5418] },
    { id: 'nasarawa', name: 'Nasarawa State (Lafia Sector)', state: 'Nasarawa State', coords: [8.4947, 8.5147] },
    { id: 'niger', name: 'Niger State (Minna, Shiroro Dam Basin)', state: 'Niger State', coords: [9.6139, 6.5569] },
    { id: 'ogun', name: 'Ogun State (Abeokuta & Ogun River)', state: 'Ogun State', coords: [7.1557, 3.3450] },
    { id: 'ondo', name: 'Ondo State (Akure & Ayetoro Coast)', state: 'Ondo State', coords: [7.2571, 5.2058] },
    { id: 'osun', name: 'Osun State (Osogbo & Osun River)', state: 'Osun State', coords: [7.7710, 4.5624] },
    { id: 'oyo', name: 'Oyo State (Ibadan & Ona River)', state: 'Oyo State', coords: [7.3775, 3.9470] },
    { id: 'plateau', name: 'Plateau State (Jos Highlands)', state: 'Plateau State', coords: [9.8965, 8.8583] },
    { id: 'sokoto', name: 'Sokoto State (Sokoto-Rima Plain)', state: 'Sokoto State', coords: [13.0627, 5.2339] },
    { id: 'taraba', name: 'Taraba State (Jalingo & Donga River)', state: 'Taraba State', coords: [8.8937, 11.3780] },
    { id: 'yobe', name: 'Yobe State (Damaturu & Yobe River)', state: 'Yobe State', coords: [11.7470, 11.9660] },
    { id: 'zamfara', name: 'Zamfara State (Gusau Bakolori Basin)', state: 'Zamfara State', coords: [12.1702, 6.6641] }
  ].map(s => ({
    id: s.id,
    name: s.name,
    state: s.state,
    coordinates: s.coords,
    zoom: 12,
    elevationAvgMeters: 150.0,
    drainageCapacity: 'Seasonal Flash Inundation',
    populationDensity: 'Medium (Approx 1.5M)',
    criticalAssets: [
      { name: `${s.state} General Hospital`, type: 'hospital', coords: [s.coords[0] + 0.005, s.coords[1] + 0.005], status: 'Normal' }
    ],
    shelters: [
      { id: `sh-${s.id}-1`, name: `${s.state} Stadium Emergency Center`, coords: [s.coords[0] + 0.01, s.coords[1] + 0.01], capacity: 1000, occupied: 220, supplies: 'High' }
    ],
    emergencyUnits: [
      { id: `unit-${s.id}-1`, agency: `${s.state} SEMA Unit`, type: 'Rescue Trucks', coords: [s.coords[0] + 0.002, s.coords[1] + 0.002], available: true }
    ]
  }))
];

const SAMPLE_INCIDENTS = [
  {
    id: 'inc-101',
    regionId: 'lagos',
    title: 'Severe Road Inundation & Trapped Commuters',
    reporterName: 'Adebayo Ogunlesi',
    reporterPhone: '+234 803 112 4490',
    coordinates: [6.452, 3.515],
    locationName: 'Lekki Phase 1 Admiral Way',
    photoUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80',
    waterDepthCategory: 'Waist Deep (~0.8m)',
    description: 'Sudden storm water overflowed local canal. At least 4 vehicles stalled. 15 people trapped on shop verandah.',
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    status: 'Verified',
    severityIndex: 88,
    priority: 'Critical',
    aiAnalysis: {
      depthMeters: 0.85,
      confidence: 0.94,
      blockedRoads: true,
      submergedPower: true,
      structuralThreat: false
    }
  },
  {
    id: 'inc-102',
    regionId: 'kogi',
    title: 'River Niger Overflow Sump in Adankolo Community',
    reporterName: 'Dr. Halima Bello',
    reporterPhone: '+234 812 998 3312',
    coordinates: [7.798, 6.742],
    locationName: 'Adankolo New Layout, Lokoja',
    photoUrl: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=800&q=80',
    waterDepthCategory: 'Overhead / Submerged (>1.5m)',
    description: 'River discharge reached critical level. 30 houses submerged up to roof line. Elderly citizens waiting on roofs.',
    timestamp: new Date(Date.now() - 40 * 60000).toISOString(),
    status: 'Verified',
    severityIndex: 96,
    priority: 'Critical',
    aiAnalysis: {
      depthMeters: 1.75,
      confidence: 0.98,
      blockedRoads: true,
      submergedPower: true,
      structuralThreat: true
    }
  }
];

module.exports = {
  REGIONS,
  SAMPLE_INCIDENTS
};
