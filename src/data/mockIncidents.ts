/**
 * OceanPulse Sentinel - Real-World Grounded Maritime Scenarios
 * Grounded in actual Indian oceanographic basins:
 * 1. MSC ELSA 3 Analog / Kochi Offshore Debris Slick (Kerala Arabian Sea)
 * 2. Chennai Ennore Port & Riverine Debris Plume (Tamil Nadu Bay of Bengal)
 * 3. Gulf of Mannar Coral Biosphere Ghost Net Anomaly (Palk Bay)
 * 4. Mumbai Offshore Convergence Zone (Maharashtra Coast)
 */

import { MarineDebrisAnomaly, CaseStudyDossier } from '../types/marine';

export const INITIAL_ANOMALIES: MarineDebrisAnomaly[] = [
  {
    id: 'ANM-IND-01',
    name: 'Kochi Offshore Container & Polymer Debris Slick',
    region: 'Kerala Coast (Arabian Sea)',
    seaBasin: 'Arabian Sea',
    countryContext: 'India',
    nearestPortCity: 'Kochi Port (Cochin)',
    coordinates: {
      lat: 9.8824,
      lng: 76.1245
    },
    polygonCoordinates: [
      [9.8950, 76.1150],
      [9.8920, 76.1380],
      [9.8700, 76.1340],
      [9.8720, 76.1120]
    ],
    firstObserved: '2026-09-24T05:42:00Z',
    lastUpdated: '2026-09-27T01:10:00Z',
    primaryClassification: 'macro_plastic',
    lookAlikes: {
      plastic: 0.78,
      vegetation: 0.11,
      foam: 0.05,
      driftwood: 0.03,
      sunGlintArtifact: 0.02,
      unknown: 0.01
    },
    confidenceScore: 84,
    uncertaintyMargin: 8,
    confidenceFactors: {
      cloudCoverPenalty: 0.92,
      sunGlintRisk: 0.88,
      spectralConsistency: 0.86,
      temporalPersistence: 0.85,
      oceanDriftCoherence: 0.89,
      sensorQualityScore: 0.91
    },
    spectralBands: {
      b02_blue: 0.098,
      b03_green: 0.082,
      b04_red: 0.065,
      b06_redEdge2: 0.084,
      b08_nir: 0.185,
      b8a_narrowNir: 0.178,
      b11_swir1: 0.092,
      b12_swir2: 0.054
    },
    fdiValue: 0.096,
    ndviValue: 0.18,
    faiValue: 0.078,
    pixelCount: 42,
    estimatedAreaHectares: 2.85,
    areaUncertaintyHectares: 0.52,
    seabedDepthMeters: 48,
    seabedZone: 'continental_shelf',
    sensorResolutionNotes: 'Sentinel-2 MSI 10m visible/NIR & 20m Red-Edge/SWIR. Area represents aggregated sub-pixel windrow slick footprint, not contiguous solid plastic sheet.',
    temporalStatus: 'increasing',
    temporalHistory: [
      {
        date: '2026-09-17',
        satellite: 'Sentinel-2A',
        areaHectares: 0,
        fdiValue: 0.008,
        cloudPercent: 8,
        status: 'absent'
      },
      {
        date: '2026-09-22',
        satellite: 'Sentinel-2B',
        areaHectares: 1.15,
        fdiValue: 0.062,
        cloudPercent: 12,
        status: 'initial_trace'
      },
      {
        date: '2026-09-27',
        satellite: 'Sentinel-2A',
        areaHectares: 2.85,
        fdiValue: 0.096,
        cloudPercent: 6,
        status: 'growing'
      }
    ],
    driftForecast: [
      {
        hourOffset: 24,
        latitude: 9.9480,
        longitude: 76.1850,
        uncertaintyRadiusKm: 2.8,
        projectedSpeedKnots: 1.6,
        dominantCurrentBearing: 42,
        dominantWindBearing: 245
      },
      {
        hourOffset: 48,
        latitude: 10.0150,
        longitude: 76.2240,
        uncertaintyRadiusKm: 5.4,
        projectedSpeedKnots: 1.4,
        dominantCurrentBearing: 38,
        dominantWindBearing: 250
      },
      {
        hourOffset: 72,
        latitude: 10.0820,
        longitude: 76.2510,
        uncertaintyRadiusKm: 8.6,
        projectedSpeedKnots: 1.2,
        dominantCurrentBearing: 32,
        dominantWindBearing: 260
      }
    ],
    accumulationHotspots: [
      {
        locationName: 'Fort Kochi Beach & Shipping Channel',
        latitude: 9.9670,
        longitude: 76.2410,
        distanceKm: 14.8,
        probabilityPercent: 84,
        coastalType: 'sandy_beach',
        ecologicalSensitivity: 'HIGH',
        estimatedStrandingHours: 32
      },
      {
        locationName: 'Munambam Fishing Harbor & Estuary',
        latitude: 10.1820,
        longitude: 76.1750,
        distanceKm: 34.2,
        probabilityPercent: 62,
        coastalType: 'mangrove_estuary',
        ecologicalSensitivity: 'CRITICAL',
        estimatedStrandingHours: 64
      },
      {
        locationName: 'Vembanad Wetland Ramsar Shoreline',
        latitude: 9.7850,
        longitude: 76.3210,
        distanceKm: 24.5,
        probabilityPercent: 38,
        coastalType: 'mangrove_estuary',
        ecologicalSensitivity: 'CRITICAL',
        estimatedStrandingHours: 58
      }
    ],
    priorityRank: 1,
    priorityScore: 92,
    priorityJustification: 'High plastic probability (78%), active expansion to 2.85 ha, confirmed multi-pass persistence, and high stranding probability (84%) along Fort Kochi public coastline within 32 hours.',
    fieldVerificationStatus: 'dispatched'
  },
  {
    id: 'ANM-IND-02',
    name: 'Chennai Ennore Plume & Floating Riverine Debris',
    region: 'Tamil Nadu Coast (Bay of Bengal)',
    seaBasin: 'Bay of Bengal',
    countryContext: 'India',
    nearestPortCity: 'Chennai Port',
    coordinates: {
      lat: 13.2450,
      lng: 80.3850
    },
    polygonCoordinates: [
      [13.2560, 80.3720],
      [13.2540, 80.3980],
      [13.2320, 80.3950],
      [13.2340, 80.3700]
    ],
    firstObserved: '2026-09-25T04:15:00Z',
    lastUpdated: '2026-09-27T00:50:00Z',
    primaryClassification: 'unknown_uncertain',
    lookAlikes: {
      plastic: 0.44,
      vegetation: 0.32,
      foam: 0.14,
      driftwood: 0.05,
      sunGlintArtifact: 0.03,
      unknown: 0.02
    },
    confidenceScore: 56,
    uncertaintyMargin: 18,
    confidenceFactors: {
      cloudCoverPenalty: 0.74,
      sunGlintRisk: 0.82,
      spectralConsistency: 0.54,
      temporalPersistence: 0.60,
      oceanDriftCoherence: 0.78,
      sensorQualityScore: 0.80
    },
    spectralBands: {
      b02_blue: 0.145,
      b03_green: 0.128,
      b04_red: 0.098,
      b06_redEdge2: 0.115,
      b08_nir: 0.152,
      b8a_narrowNir: 0.142,
      b11_swir1: 0.088,
      b12_swir2: 0.045
    },
    fdiValue: 0.048,
    ndviValue: 0.28,
    faiValue: 0.054,
    pixelCount: 26,
    estimatedAreaHectares: 1.45,
    areaUncertaintyHectares: 0.48,
    seabedDepthMeters: 22,
    seabedZone: 'nearshore_coastal',
    sensorResolutionNotes: 'High sediment discharge and river water hyacinth mixing from Kosasthalaiyar river mouth causing spectral ambiguity.',
    temporalStatus: 'newly_appeared',
    temporalHistory: [
      {
        date: '2026-09-20',
        satellite: 'Sentinel-2B',
        areaHectares: 0,
        fdiValue: 0.005,
        cloudPercent: 24,
        status: 'absent'
      },
      {
        date: '2026-09-25',
        satellite: 'Sentinel-2A',
        areaHectares: 1.45,
        fdiValue: 0.048,
        cloudPercent: 14,
        status: 'initial_trace'
      }
    ],
    driftForecast: [
      {
        hourOffset: 24,
        latitude: 13.3100,
        longitude: 80.4150,
        uncertaintyRadiusKm: 3.5,
        projectedSpeedKnots: 1.8,
        dominantCurrentBearing: 22,
        dominantWindBearing: 210
      },
      {
        hourOffset: 48,
        latitude: 13.3850,
        longitude: 80.4350,
        uncertaintyRadiusKm: 6.8,
        projectedSpeedKnots: 1.5,
        dominantCurrentBearing: 18,
        dominantWindBearing: 205
      },
      {
        hourOffset: 72,
        latitude: 13.4600,
        longitude: 80.4480,
        uncertaintyRadiusKm: 10.2,
        projectedSpeedKnots: 1.3,
        dominantCurrentBearing: 15,
        dominantWindBearing: 200
      }
    ],
    accumulationHotspots: [
      {
        locationName: 'Pulicat Lake Bird Sanctuary Barrier Island',
        latitude: 13.4150,
        longitude: 80.3250,
        distanceKm: 22.4,
        probabilityPercent: 71,
        coastalType: 'mangrove_estuary',
        ecologicalSensitivity: 'CRITICAL',
        estimatedStrandingHours: 44
      },
      {
        locationName: 'Kattupalli Port Breakwater',
        latitude: 13.3080,
        longitude: 80.3450,
        distanceKm: 8.6,
        probabilityPercent: 54,
        coastalType: 'harbor_port',
        ecologicalSensitivity: 'MODERATE',
        estimatedStrandingHours: 26
      }
    ],
    priorityRank: 2,
    priorityScore: 74,
    priorityJustification: 'Spectral ambiguity (44% plastic vs 32% hyacinth). Designated UNCERTAIN — FIELD VERIFICATION RECOMMENDED due to imminent drift toward Pulicat Lake ecosystem.',
    fieldVerificationStatus: 'unverified'
  },
  {
    id: 'ANM-IND-03',
    name: 'Gulf of Mannar Ghost Net / ALDFG Entanglement',
    region: 'Palk Bay / Mannar Biosphere',
    seaBasin: 'Indian Ocean Equatorial',
    countryContext: 'India',
    nearestPortCity: 'Rameswaram / Tuticorin',
    coordinates: {
      lat: 9.1540,
      lng: 79.2850
    },
    polygonCoordinates: [
      [9.1620, 79.2780],
      [9.1600, 79.2940],
      [9.1450, 79.2910],
      [9.1470, 79.2750]
    ],
    firstObserved: '2026-09-21T05:10:00Z',
    lastUpdated: '2026-09-26T18:30:00Z',
    primaryClassification: 'fishing_gear_nets',
    lookAlikes: {
      plastic: 0.28,
      vegetation: 0.18,
      foam: 0.04,
      driftwood: 0.02,
      sunGlintArtifact: 0.01,
      unknown: 0.47 // High unknown due to submerged nylon netting
    },
    confidenceScore: 68,
    uncertaintyMargin: 14,
    confidenceFactors: {
      cloudCoverPenalty: 0.95,
      sunGlintRisk: 0.85,
      spectralConsistency: 0.65,
      temporalPersistence: 0.80,
      oceanDriftCoherence: 0.82,
      sensorQualityScore: 0.88
    },
    spectralBands: {
      b02_blue: 0.082,
      b03_green: 0.075,
      b04_red: 0.052,
      b06_redEdge2: 0.068,
      b08_nir: 0.125,
      b8a_narrowNir: 0.118,
      b11_swir1: 0.062,
      b12_swir2: 0.038
    },
    fdiValue: 0.058,
    ndviValue: 0.12,
    faiValue: 0.045,
    pixelCount: 18,
    estimatedAreaHectares: 0.95,
    areaUncertaintyHectares: 0.35,
    seabedDepthMeters: 8,
    seabedZone: 'nearshore_coastal',
    sensorResolutionNotes: 'Submerged nylon monofilament nets present weakened NIR reflectance due to water column attenuation. Classified as fishing gear through elongated spatial geometry and low NDVI.',
    temporalStatus: 'persistent',
    temporalHistory: [
      {
        date: '2026-09-16',
        satellite: 'Sentinel-2A',
        areaHectares: 0.85,
        fdiValue: 0.052,
        cloudPercent: 5,
        status: 'initial_trace'
      },
      {
        date: '2026-09-21',
        satellite: 'Sentinel-2B',
        areaHectares: 0.95,
        fdiValue: 0.058,
        cloudPercent: 4,
        status: 'persistent'
      }
    ],
    driftForecast: [
      {
        hourOffset: 24,
        latitude: 9.1720,
        longitude: 79.3120,
        uncertaintyRadiusKm: 1.8,
        projectedSpeedKnots: 0.8,
        dominantCurrentBearing: 65,
        dominantWindBearing: 185
      },
      {
        hourOffset: 48,
        latitude: 9.1850,
        longitude: 79.3350,
        uncertaintyRadiusKm: 3.2,
        projectedSpeedKnots: 0.7,
        dominantCurrentBearing: 60,
        dominantWindBearing: 180
      },
      {
        hourOffset: 72,
        latitude: 9.1980,
        longitude: 79.3550,
        uncertaintyRadiusKm: 4.8,
        projectedSpeedKnots: 0.6,
        dominantCurrentBearing: 55,
        dominantWindBearing: 175
      }
    ],
    accumulationHotspots: [
      {
        locationName: 'Krusadai Island Coral Reef Shoal',
        latitude: 9.2450,
        longitude: 79.2150,
        distanceKm: 12.4,
        probabilityPercent: 65,
        coastalType: 'coral_reef',
        ecologicalSensitivity: 'CRITICAL',
        estimatedStrandingHours: 38
      }
    ],
    priorityRank: 3,
    priorityScore: 71,
    priorityJustification: 'Critical ecological sensitivity: Proximity to Dugong feeding grounds and Marine National Park coral patches.',
    fieldVerificationStatus: 'unverified'
  },
  {
    id: 'ANM-IND-04',
    name: 'Mumbai Harbor Offshore Convergence Slick',
    region: 'Maharashtra Coast (Arabian Sea)',
    seaBasin: 'Arabian Sea',
    countryContext: 'India',
    nearestPortCity: 'Mumbai Port (JNPT)',
    coordinates: {
      lat: 18.8450,
      lng: 72.7120
    },
    polygonCoordinates: [
      [18.8550, 72.7020],
      [18.8520, 72.7240],
      [18.8350, 72.7200],
      [18.8380, 72.6980]
    ],
    firstObserved: '2026-09-26T06:05:00Z',
    lastUpdated: '2026-09-27T01:00:00Z',
    primaryClassification: 'sea_foam',
    lookAlikes: {
      plastic: 0.16,
      vegetation: 0.08,
      foam: 0.65,
      driftwood: 0.04,
      sunGlintArtifact: 0.05,
      unknown: 0.02
    },
    confidenceScore: 79,
    uncertaintyMargin: 9,
    confidenceFactors: {
      cloudCoverPenalty: 0.88,
      sunGlintRisk: 0.78,
      spectralConsistency: 0.82,
      temporalPersistence: 0.50,
      oceanDriftCoherence: 0.85,
      sensorQualityScore: 0.86
    },
    spectralBands: {
      b02_blue: 0.215,
      b03_green: 0.185,
      b04_red: 0.142,
      b06_redEdge2: 0.108,
      b08_nir: 0.095,
      b8a_narrowNir: 0.088,
      b11_swir1: 0.042,
      b12_swir2: 0.024
    },
    fdiValue: 0.012,
    ndviValue: -0.15,
    faiValue: -0.025,
    pixelCount: 31,
    estimatedAreaHectares: 1.80,
    areaUncertaintyHectares: 0.40,
    seabedDepthMeters: 34,
    seabedZone: 'continental_shelf',
    sensorResolutionNotes: 'High reflectance in Blue and Green with linear decay into SWIR characteristic of organic surfactant foam and ship wake convergence.',
    temporalStatus: 'newly_appeared',
    temporalHistory: [
      {
        date: '2026-09-26',
        satellite: 'Sentinel-2B',
        areaHectares: 1.80,
        fdiValue: 0.012,
        cloudPercent: 8,
        status: 'initial_trace'
      }
    ],
    driftForecast: [
      {
        hourOffset: 24,
        latitude: 18.8920,
        longitude: 72.7480,
        uncertaintyRadiusKm: 2.5,
        projectedSpeedKnots: 1.2,
        dominantCurrentBearing: 35,
        dominantWindBearing: 270
      }
    ],
    accumulationHotspots: [
      {
        locationName: 'Alibaug Sandy Coastline',
        latitude: 18.6450,
        longitude: 72.8680,
        distanceKm: 26.0,
        probabilityPercent: 32,
        coastalType: 'sandy_beach',
        ecologicalSensitivity: 'LOW',
        estimatedStrandingHours: 48
      }
    ],
    priorityRank: 4,
    priorityScore: 38,
    priorityJustification: 'Low priority: Classified as harmless sea foam / surfactant wake (foam probability 65%, FDI only 0.012). No toxic plastic threat detected.',
    fieldVerificationStatus: 'unverified'
  }
];

export const REAL_WORLD_CASE_STUDY: CaseStudyDossier = {
  id: 'CASE-MSC-ELSA3',
  title: 'MSC ELSA 3 Container Mishap & Debris Tracking',
  subtitle: 'Kochi Offshore, Kerala Coast — Operational Gap Analysis',
  dateOfEvent: 'May 2024 (Southwest Monsoon)',
  location: '28 NM off Kochi Port, Kerala (Arabian Sea)',
  vesselInvolved: 'Feeder Container Vessel MSC ELSA 3',
  description: 'During rough Southwest monsoon conditions off the coast of Kochi, multiple 40-foot shipping containers carrying consumer goods, plastic resin pellets (nurdles), and packaging materials were dislodged. Within 48 hours, buoyant plastic debris formed elongated convergence windrows that began stranding across beaches from Alappuzha to Fort Kochi.',
  whatAgenciesDid: 'Indian Coast Guard (ICG) and state marine police deployed Dornier patrol aircraft for visual spotting and dispatched fast patrol vessels. INCOIS issued general regional wave and current bulletins. Local municipal authorities conducted manual cleanup only after beach stranding occurred.',
  existingSystemGaps: [
    'Visual Dornier reconnaissance was limited by monsoonal low cloud ceilings and pilot line-of-sight.',
    'INCOIS ocean current models operated at basin scale (1/12 degree ~9 km), too coarse to forecast exact 500m nearshore beaching hotspots.',
    'No automated satellite spectral pipeline discriminated between flotsam, mud banks (Chakara), and buoyant plastic debris.',
    'Clean-up crews had no priority ranking system and deployed reactively only after tourist beaches were already fouled.'
  ],
  whatOceanPulseAdds: [
    'Automated Sentinel-2 L2A ingestion using the Biermann FDI and Red-Edge thresholding to detect aggregated debris windrows.',
    'Multi-class look-alike filtering to separate genuine polymer slicks from high monsoonal turbidity and Kerala mud banks (Chakara).',
    'High-resolution Lagrangian drift forecasting combining INCOIS OSF currents with 2.5% wind leeway factors.',
    'Dynamic Beaching Priority Index that dispatches coastal barrier booms and municipal teams 24 to 48 hours BEFORE coastal stranding.'
  ],
  publicDataSourcesUsed: [
    'Copernicus Sentinel-2 Level-2A Bottom-Of-Atmosphere (BOA) Reflectance (Free/Public Open Access)',
    'INCOIS Ocean State Forecast (OSF) Surface Currents (Public Web Portal)',
    'ECMWF ERA5 / GFS 10-meter wind vectors (NOAA/ECMWF Open Data)',
    'GEBCO 2024 Global High-Resolution Ocean Bathymetry'
  ],
  anomalies: INITIAL_ANOMALIES
};
