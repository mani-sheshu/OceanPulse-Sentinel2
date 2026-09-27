/**
 * OceanPulse Sentinel - Main Application Entrypoint
 * Marine Floating Material Intelligence & Drift Response System
 */

import React, { useState } from 'react';
import { MarineDebrisAnomaly } from './types/marine';
import { INITIAL_ANOMALIES, REAL_WORLD_CASE_STUDY } from './data/mockIncidents';
import { Navbar } from './components/Navbar';
import { MarineMap } from './components/Map/MarineMap';
import { IncidentDetectionPanel } from './components/Sidebar/IncidentDetectionPanel';
import { OceanTelemetryPanel } from './components/Sidebar/OceanTelemetryPanel';
import { AnomalyDetailModal } from './components/Inspector/AnomalyDetailModal';
import { PriorityBoard } from './components/Prioritization/PriorityBoard';
import { VerificationModal } from './components/FieldVerification/VerificationModal';
import { OceanPulseAssistant } from './components/AiAssistant/OceanPulseAssistant';
import { MasterDossierModal } from './components/ResearchDossier/MasterDossierModal';
import { estimateSeabedDepth, BathymetryResult } from './utils/gebcoBathymetry';
import { 
  ShieldAlert, 
  MapPin, 
  Activity, 
  Compass, 
  Sparkles, 
  ChevronRight, 
  Sliders, 
  PlusCircle, 
  AlertCircle,
  TrendingUp,
  Radio,
  FileText
} from 'lucide-react';

export default function App() {
  const [anomalies, setAnomalies] = useState<MarineDebrisAnomaly[]>(INITIAL_ANOMALIES);
  const [activeAnomaly, setActiveAnomaly] = useState<MarineDebrisAnomaly | null>(INITIAL_ANOMALIES[0]);
  const [timeHorizon, setTimeHorizon] = useState<'now' | '24h' | '48h' | '72h'>('now');
  const [currentView, setCurrentView] = useState<'map' | 'priority_board'>('map');

  // GEBCO Bathymetry depth state
  const [inspectedDepth, setInspectedDepth] = useState<BathymetryResult | null>(() => {
    if (INITIAL_ANOMALIES[0]) {
      return estimateSeabedDepth(INITIAL_ANOMALIES[0].coordinates.lat, INITIAL_ANOMALIES[0].coordinates.lng);
    }
    return null;
  });
  const [inspectedCoords, setInspectedCoords] = useState<{ lat: number; lng: number } | null>(() => {
    if (INITIAL_ANOMALIES[0]) {
      return { lat: INITIAL_ANOMALIES[0].coordinates.lat, lng: INITIAL_ANOMALIES[0].coordinates.lng };
    }
    return null;
  });

  // Modals & Panels
  const [inspectorAnomaly, setInspectorAnomaly] = useState<MarineDebrisAnomaly | null>(null);
  const [verificationAnomaly, setVerificationAnomaly] = useState<MarineDebrisAnomaly | null>(null);
  const [isMasterDossierOpen, setIsMasterDossierOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [newAlertBanner, setNewAlertBanner] = useState<string | null>(null);

  // Handle selecting an anomaly from map or dropdown
  const handleSelectAnomaly = (anomaly: MarineDebrisAnomaly) => {
    setActiveAnomaly(anomaly);
    const depth = estimateSeabedDepth(anomaly.coordinates.lat, anomaly.coordinates.lng);
    setInspectedDepth(depth);
    setInspectedCoords({ lat: anomaly.coordinates.lat, lng: anomaly.coordinates.lng });
  };

  // Handle submitting ground truth verification
  const handleSaveVerification = (updatedAnomaly: MarineDebrisAnomaly) => {
    setAnomalies(prev => prev.map(a => a.id === updatedAnomaly.id ? updatedAnomaly : a));
    if (activeAnomaly?.id === updatedAnomaly.id) {
      setActiveAnomaly(updatedAnomaly);
    }
  };

  // Section 11: Event Detection simulation button
  const handleSimulateNewOverpass = () => {
    const newEvent: MarineDebrisAnomaly = {
      id: `ANM-IND-0${anomalies.length + 1}`,
      name: 'Paradip Offshore Pelagic Convergence Slick',
      region: 'Odisha Coast (Bay of Bengal)',
      seaBasin: 'Bay of Bengal',
      countryContext: 'India',
      nearestPortCity: 'Paradip Port',
      coordinates: {
        lat: 20.1250,
        lng: 86.7450
      },
      polygonCoordinates: [
        [20.1380, 86.7320],
        [20.1350, 86.7580],
        [20.1120, 86.7520],
        [20.1150, 86.7280]
      ],
      firstObserved: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      primaryClassification: 'macro_plastic',
      lookAlikes: {
        plastic: 0.72,
        vegetation: 0.14,
        foam: 0.08,
        driftwood: 0.03,
        sunGlintArtifact: 0.02,
        unknown: 0.01
      },
      confidenceScore: 81,
      uncertaintyMargin: 9,
      confidenceFactors: {
        cloudCoverPenalty: 0.90,
        sunGlintRisk: 0.85,
        spectralConsistency: 0.82,
        temporalPersistence: 0.70,
        oceanDriftCoherence: 0.86,
        sensorQualityScore: 0.88
      },
      spectralBands: {
        b02_blue: 0.095,
        b03_green: 0.080,
        b04_red: 0.062,
        b06_redEdge2: 0.082,
        b08_nir: 0.178,
        b8a_narrowNir: 0.170,
        b11_swir1: 0.090,
        b12_swir2: 0.048
      },
      fdiValue: 0.088,
      ndviValue: 0.16,
      faiValue: 0.071,
      pixelCount: 38,
      estimatedAreaHectares: 2.10,
      areaUncertaintyHectares: 0.45,
      seabedDepthMeters: 52,
      seabedZone: 'continental_shelf',
      sensorResolutionNotes: 'Newly appeared anomaly identified via baseline difference against 30-day clear water ocean reflectance.',
      temporalStatus: 'newly_appeared',
      temporalHistory: [
        {
          date: '2026-09-27',
          satellite: 'Sentinel-2B',
          areaHectares: 2.10,
          fdiValue: 0.088,
          cloudPercent: 7,
          status: 'initial_trace'
        }
      ],
      driftForecast: [
        {
          hourOffset: 24,
          latitude: 20.1850,
          longitude: 86.7950,
          uncertaintyRadiusKm: 2.4,
          projectedSpeedKnots: 1.5,
          dominantCurrentBearing: 45,
          dominantWindBearing: 220
        },
        {
          hourOffset: 48,
          latitude: 20.2450,
          longitude: 86.8450,
          uncertaintyRadiusKm: 4.8,
          projectedSpeedKnots: 1.3,
          dominantCurrentBearing: 40,
          dominantWindBearing: 215
        },
        {
          hourOffset: 72,
          latitude: 20.3100,
          longitude: 86.8850,
          uncertaintyRadiusKm: 7.6,
          projectedSpeedKnots: 1.1,
          dominantCurrentBearing: 35,
          dominantWindBearing: 210
        }
      ],
      accumulationHotspots: [
        {
          locationName: 'Gahirmatha Olive Ridley Turtle Sanctuary',
          latitude: 20.7150,
          longitude: 87.0500,
          distanceKm: 68.0,
          probabilityPercent: 78,
          coastalType: 'mangrove_estuary',
          ecologicalSensitivity: 'CRITICAL',
          estimatedStrandingHours: 54
        }
      ],
      priorityRank: 2,
      priorityScore: 88,
      priorityJustification: 'New large marine debris event: 2.10 ha polymer slick drifting north-eastward toward Gahirmatha Marine Sanctuary nesting beaches.',
      fieldVerificationStatus: 'unverified'
    };

    setAnomalies([newEvent, ...anomalies]);
    setActiveAnomaly(newEvent);
    setNewAlertBanner(`NEW POSSIBLE MARINE DEBRIS EVENT DETECTED: ${newEvent.name} (FDI: ${newEvent.fdiValue.toFixed(3)})`);
    setTimeout(() => setNewAlertBanner(null), 8000);
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Top Navbar */}
      <Navbar
        anomalies={anomalies}
        activeAnomaly={activeAnomaly}
        onSelectAnomaly={handleSelectAnomaly}
        onOpenMasterDossier={() => setIsMasterDossierOpen(true)}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      {/* Emergency Event Alert Banner (Section 11) */}
      {newAlertBanner && (
        <div className="bg-rose-600 text-white px-4 py-2 text-xs font-bold flex items-center justify-between shadow-xl animate-bounce z-30">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 animate-ping" />
            <span>{newAlertBanner}</span>
          </div>
          <button
            onClick={() => setNewAlertBanner(null)}
            className="text-white hover:text-slate-200 text-sm font-black"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 relative overflow-hidden flex">
        {currentView === 'map' ? (
          <div className="relative w-full h-full flex overflow-hidden">
            {/* 1. Left Sidebar: Detection, Classification & Field Priority */}
            <IncidentDetectionPanel
              activeAnomaly={activeAnomaly}
              onOpenInspector={() => setInspectorAnomaly(activeAnomaly)}
              onOpenVerification={() => setVerificationAnomaly(activeAnomaly)}
              timeHorizon={timeHorizon}
            />

            {/* 2. Middle Hero: Clean GIS Map Canvas (occupies ~65% width) */}
            <div className="flex-1 h-full relative">
              <MarineMap
                anomalies={anomalies}
                activeAnomaly={activeAnomaly}
                onSelectAnomaly={handleSelectAnomaly}
                timeHorizon={timeHorizon}
                setTimeHorizon={setTimeHorizon}
                onDepthInspected={(depth, coords) => {
                  setInspectedDepth(depth);
                  setInspectedCoords(coords);
                }}
              />

              {/* Event Simulator Action (Top Right of map) */}
              <div className="absolute top-4 right-4 z-10 hidden md:block">
                <button
                  onClick={handleSimulateNewOverpass}
                  className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-700/80 shadow-xl flex items-center gap-2 transition-all cursor-pointer"
                  title="Simulate a new Sentinel-2 overpass detecting a new anomaly"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Simulate Overpass Event</span>
                </button>
              </div>
            </div>

            {/* 3. Right Sidebar: Ocean Telemetry & Environmental Context */}
            <OceanTelemetryPanel
              activeAnomaly={activeAnomaly}
              inspectedDepth={inspectedDepth}
              inspectedCoords={inspectedCoords}
              onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
            />
          </div>
        ) : (
          /* Priority Queue View */
          <div className="w-full h-full overflow-y-auto p-4 sm:p-6 max-w-6xl mx-auto">
            <PriorityBoard
              anomalies={anomalies}
              onSelectAnomaly={(anom) => {
                handleSelectAnomaly(anom);
                setCurrentView('map');
              }}
              onOpenVerification={(anom) => setVerificationAnomaly(anom)}
            />
          </div>
        )}
      </div>

      {/* Modals & Slide-overs */}
      <AnomalyDetailModal
        anomaly={inspectorAnomaly}
        onClose={() => setInspectorAnomaly(null)}
        onOpenVerification={(anom) => {
          setInspectorAnomaly(null);
          setVerificationAnomaly(anom);
        }}
      />

      <VerificationModal
        anomaly={verificationAnomaly}
        onClose={() => setVerificationAnomaly(null)}
        onSubmitVerification={handleSaveVerification}
      />

      <MasterDossierModal
        isOpen={isMasterDossierOpen}
        onClose={() => setIsMasterDossierOpen(false)}
      />

      <OceanPulseAssistant
        activeAnomaly={activeAnomaly}
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
      />
    </div>
  );
}
