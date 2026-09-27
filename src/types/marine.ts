/**
 * OceanPulse Sentinel - Marine Floating Material Intelligence
 * Types and Data Contracts
 */

export type FloatingMaterialClass = 
  | 'macro_plastic'
  | 'fishing_gear_nets'
  | 'sargassum_vegetation'
  | 'sea_foam'
  | 'driftwood_natural'
  | 'manmade_debris'
  | 'oil_slick_sheen'
  | 'unknown_uncertain';

export interface SpectralBands {
  b02_blue: number;      // 490 nm
  b03_green: number;     // 560 nm
  b04_red: number;       // 665 nm
  b06_redEdge2: number;  // 740 nm
  b08_nir: number;       // 842 nm
  b8a_narrowNir: number; // 865 nm
  b11_swir1: number;     // 1610 nm
  b12_swir2: number;     // 2190 nm
}

export interface LookAlikeProbabilities {
  plastic: number;          // Macroplastics / polymers
  vegetation: number;       // Sargassum, algae, hyacinth
  foam: number;             // Wave whitecaps, surfactant foam
  driftwood: number;        // Flotsam, timber
  sunGlintArtifact: number; // Specular solar reflection
  unknown: number;          // Unresolved sub-pixel signal
}

export interface ConfidenceFactors {
  cloudCoverPenalty: number;     // 0 to 1 (1 = clear, 0 = overcast)
  sunGlintRisk: number;          // 0 to 1 (0 = high glint, 1 = no glint)
  spectralConsistency: number;   // 0 to 1 (matches polymeric signature)
  temporalPersistence: number;   // 0 to 1 (seen across multiple scenes)
  oceanDriftCoherence: number;   // 0 to 1 (drift vector aligns with HF radar/ECMWF)
  sensorQualityScore: number;    // 0 to 1 (zenith angle, atmospheric correction L2A)
}

export interface DriftWaypoint {
  hourOffset: number;          // +24, +48, +72
  latitude: number;
  longitude: number;
  uncertaintyRadiusKm: number; // Error radius (semi-major axis)
  projectedSpeedKnots: number;
  dominantCurrentBearing: number;
  dominantWindBearing: number;
}

export interface CoastalAccumulationRisk {
  locationName: string;
  latitude: number;
  longitude: number;
  distanceKm: number;
  probabilityPercent: number; // e.g. 84%
  coastalType: 'sandy_beach' | 'mangrove_estuary' | 'coral_reef' | 'harbor_port' | 'rocky_shore';
  ecologicalSensitivity: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW';
  estimatedStrandingHours: number;
}

export interface HistoricalObservation {
  date: string;
  satellite: 'Sentinel-2A' | 'Sentinel-2B' | 'Landsat-9' | 'PlanetScope';
  areaHectares: number;
  fdiValue: number;
  cloudPercent: number;
  status: 'absent' | 'initial_trace' | 'growing' | 'peak' | 'dispersing' | 'persistent';
  thumbnailUrl?: string;
}

export interface MarineDebrisAnomaly {
  id: string;
  name: string;
  region: string;
  seaBasin: 'Arabian Sea' | 'Bay of Bengal' | 'Indian Ocean Equatorial';
  countryContext: 'India' | 'International Waters';
  nearestPortCity: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  polygonCoordinates: [number, number][]; // Lat, Lng bounding polygon
  firstObserved: string;
  lastUpdated: string;
  primaryClassification: FloatingMaterialClass;
  lookAlikes: LookAlikeProbabilities;
  confidenceScore: number; // 0 to 100%
  uncertaintyMargin: number; // ± %
  confidenceFactors: ConfidenceFactors;
  spectralBands: SpectralBands;
  fdiValue: number; // Floating Debris Index
  ndviValue: number; // Normalized Difference Vegetation Index
  faiValue: number; // Floating Algae Index
  pixelCount: number; // e.g., 34 pixels (at 10m GSD)
  estimatedAreaHectares: number; // e.g., 3.4 ha
  areaUncertaintyHectares: number; // e.g., ±0.8 ha
  seabedDepthMeters?: number; // Sourced from GEBCO Global Bathymetry Grid
  seabedZone?: 'continental_shelf' | 'continental_slope' | 'abyssal_plain' | 'nearshore_coastal';
  sensorResolutionNotes: string;
  temporalStatus: 'newly_appeared' | 'persistent' | 'increasing' | 'decreasing' | 'moving' | 'dispersed';
  temporalHistory: HistoricalObservation[];
  driftForecast: DriftWaypoint[];
  accumulationHotspots: CoastalAccumulationRisk[];
  priorityRank: number; // 1, 2, 3...
  priorityScore: number; // 0 to 100
  priorityJustification: string;
  fieldVerificationStatus: 'unverified' | 'dispatched' | 'confirmed_match' | 'false_positive_vegetation' | 'false_positive_foam' | 'inconclusive';
  fieldReport?: {
    verifiedAt: string;
    inspector: string;
    vesselOrDrone: string;
    groundTruthClass: FloatingMaterialClass;
    visualDescription: string;
    photoAttached: boolean;
  };
}

export interface CaseStudyDossier {
  id: string;
  title: string;
  subtitle: string;
  dateOfEvent: string;
  location: string;
  vesselInvolved?: string;
  description: string;
  whatAgenciesDid: string;
  existingSystemGaps: string[];
  whatOceanPulseAdds: string[];
  publicDataSourcesUsed: string[];
  anomalies: MarineDebrisAnomaly[];
}
