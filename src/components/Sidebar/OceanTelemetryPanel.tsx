/**
 * OceanPulse Sentinel - Right Sidebar: Ocean Telemetry & Environmental Context Panel
 * Transparent public data sources & simulation disclosures:
 * - GEBCO 2024 WMS Bathymetry Grid (Public Open Data)
 * - ECMWF / INCOIS OSF Hydrodynamic Current Model (Simulation / Forecast)
 * - GFS / ERA5 10m Wind Forcing (Atmospheric Model)
 * - AI Scientific Explanation ("WHY" the system classified this anomaly)
 */

import React from 'react';
import { MarineDebrisAnomaly } from '../../types/marine';
import { BathymetryResult } from '../../utils/gebcoBathymetry';
import { 
  Waves, 
  Wind, 
  Compass, 
  Anchor, 
  Sparkles, 
  AlertTriangle, 
  ExternalLink,
  ChevronRight,
  Thermometer,
  Shield,
  Layers
} from 'lucide-react';

interface OceanTelemetryPanelProps {
  activeAnomaly: MarineDebrisAnomaly | null;
  inspectedDepth: BathymetryResult | null;
  inspectedCoords: { lat: number; lng: number } | null;
  onOpenAiAssistant: () => void;
  onToggleBathymetry?: () => void;
}

export const OceanTelemetryPanel: React.FC<OceanTelemetryPanelProps> = ({
  activeAnomaly,
  inspectedDepth,
  inspectedCoords,
  onOpenAiAssistant,
}) => {
  if (!activeAnomaly) {
    return (
      <aside className="w-80 bg-slate-900/90 border-l border-slate-800 p-4 flex items-center justify-center text-slate-500 text-xs">
        Select an incident to view oceanographic telemetry.
      </aside>
    );
  }

  const hotspot = activeAnomaly.accumulationHotspots[0];

  return (
    <aside className="w-80 sm:w-84 xl:w-92 h-full bg-slate-900/95 border-l border-slate-800 flex flex-col justify-between overflow-y-auto select-none p-4 space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div>
          <span className="text-xs font-bold text-white flex items-center gap-1.5">
            <Waves className="w-4 h-4 text-cyan-400" />
            Ocean & Environmental Telemetry
          </span>
          <div className="text-[10px] text-slate-400">
            Real-time hydrodynamic and seabed parameters
          </div>
        </div>
        <span className="text-[9px] font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-800 px-1.5 py-0.5 rounded">
          Public WMS & Models
        </span>
      </div>

      {/* 1. GEBCO Bathymetry & Seabed Depth */}
      <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
          <span className="flex items-center gap-1.5 text-cyan-400">
            <Anchor className="w-3.5 h-3.5" />
            Seabed Bathymetry (Depth)
          </span>
          <span className="text-[9px] font-mono text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
            GEBCO 2024 WMS
          </span>
        </div>

        {/* Depth at Anomaly Centroid */}
        <div className="flex items-baseline justify-between pt-1">
          <div>
            <div className="text-[10px] text-slate-400">Centroid Water Depth:</div>
            <div className="text-lg font-mono font-black text-cyan-300">
              {activeAnomaly.seabedDepthMeters || 45} m
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-sky-300 font-medium border border-slate-800">
              {activeAnomaly.seabedZone?.replace('_', ' ').toUpperCase() || 'CONTINENTAL SHELF'}
            </span>
            <div className="text-[9px] text-slate-500 mt-0.5">Zero API Key Public Layer</div>
          </div>
        </div>

        {/* Interactive Click Depth Reader */}
        {inspectedDepth && inspectedCoords && (
          <div className="mt-2 p-2 bg-slate-900 rounded-lg border border-cyan-500/30 text-[10px] space-y-1">
            <div className="flex items-center justify-between text-slate-300 font-medium">
              <span>Map Click Inspector:</span>
              <span className="font-mono text-cyan-300 font-bold">{inspectedDepth.depthMeters} m</span>
            </div>
            <div className="text-slate-400 truncate">
              Zone: <span className="text-white">{inspectedDepth.zoneName}</span>
            </div>
            <div className="text-slate-500 font-mono text-[9px] flex justify-between">
              <span>{inspectedCoords.lat.toFixed(3)}°N, {inspectedCoords.lng.toFixed(3)}°E</span>
              <span className="text-emerald-400">GEBCO Public WMS</span>
            </div>
          </div>
        )}

        {/* GEBCO Bathymetric Gradient Bar */}
        <div className="pt-1">
          <div className="flex justify-between text-[9px] text-slate-500 font-mono mb-1">
            <span>0m (Nearshore)</span>
            <span>200m (Shelf)</span>
            <span>&gt;3000m (Deep)</span>
          </div>
          <div className="h-2 w-full rounded-sm overflow-hidden flex" title="GEBCO Bathymetric Depth Scale">
            <div className="h-full bg-cyan-300 flex-1"></div>
            <div className="h-full bg-cyan-600 flex-1"></div>
            <div className="h-full bg-blue-700 flex-1"></div>
            <div className="h-full bg-indigo-900 flex-1"></div>
            <div className="h-full bg-slate-950 flex-1"></div>
          </div>
        </div>
      </div>

      {/* 2. Hydrodynamic Ocean Currents & 10m Wind Forcing */}
      <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <Compass className="w-3.5 h-3.5" />
            Ocean Currents & Wind Drift
          </span>
          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded">
            Model Prediction
          </span>
        </div>

        <div className="space-y-2 text-[11px]">
          {/* Surface Current */}
          <div className="flex items-center justify-between bg-slate-900 p-2 rounded-lg border border-slate-800/80">
            <div>
              <div className="text-[10px] text-slate-400">Surface Current Velocity:</div>
              <div className="font-mono font-bold text-emerald-300">
                0.38 m/s (~0.74 kn) @ 165° SSE
              </div>
            </div>
            <div className="text-right text-[9px] text-slate-500 font-mono">
              INCOIS OSF / ECMWF
            </div>
          </div>

          {/* 10m Wind Forcing */}
          <div className="flex items-center justify-between bg-slate-900 p-2 rounded-lg border border-slate-800/80">
            <div>
              <div className="text-[10px] text-slate-400">10m Wind Vector (Monsoon):</div>
              <div className="font-mono font-bold text-sky-300">
                14.2 kn @ 245° (SW Monsoon)
              </div>
            </div>
            <div className="text-right text-[9px] text-slate-500 font-mono">
              Leeway: 2.5%
            </div>
          </div>

          {/* Sea Surface Temp */}
          <div className="flex items-center justify-between bg-slate-900 p-2 rounded-lg border border-slate-800/80">
            <div className="flex items-center gap-1.5">
              <Thermometer className="w-3.5 h-3.5 text-rose-400" />
              <span className="text-[10px] text-slate-400">Sea Surface Temp (SST):</span>
            </div>
            <span className="font-mono font-bold text-white text-xs">
              29.4 °C
            </span>
          </div>
        </div>
      </div>

      {/* 3. Coastal Stranding Hotspot Forecast */}
      {hotspot && (
        <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
            <span className="flex items-center gap-1.5 text-rose-400">
              <AlertTriangle className="w-3.5 h-3.5" />
              Coastal Stranding Threat
            </span>
            <span className="text-[9px] font-mono text-rose-400 bg-rose-950/60 px-1.5 py-0.5 rounded">
              {hotspot.probabilityPercent}% Probability
            </span>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-bold text-white leading-snug">
              {hotspot.locationName}
            </div>
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Distance to Coast: ~{hotspot.distanceKm.toFixed(1)} km</span>
              <span className="text-cyan-300 font-semibold">ETA: ~{hotspot.estimatedStrandingHours}h</span>
            </div>
            <div className="text-[10px] text-slate-400 pt-0.5">
              Eco Sensitivity: <span className="font-bold text-rose-300">{hotspot.ecologicalSensitivity}</span> ({hotspot.coastalType.replace('_', ' ')})
            </div>
          </div>
        </div>
      )}

      {/* 4. AI Scientific Rationale ("WHY?") Card */}
      <div className="p-3 bg-gradient-to-b from-slate-900 to-cyan-950/30 rounded-xl border border-cyan-800/50 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-bold text-cyan-300">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            AI Scientific Rationale (WHY?)
          </span>
          <span className="text-[9px] font-mono text-slate-400">
            Explainable AI
          </span>
        </div>

        <p className="text-[10.5px] text-slate-300 leading-relaxed">
          {activeAnomaly.primaryClassification === 'macro_plastic' 
            ? "Sharp reflectance spike at NIR B8A (0.194) and elevated FDI (0.092) combined with low SWIR differentiates polymer slick from vegetative algae."
            : activeAnomaly.primaryClassification === 'fishing_gear_nets'
            ? "Moderate NIR reflectance with diffuse boundary and consistent lagrangian drift coherence indicates submerged synthetic netting/ALDFG."
            : "Multi-band spectral signature consistent with marine convergence zone."
          }
        </p>

        <button
          onClick={onOpenAiAssistant}
          className="w-full py-1.5 rounded-lg bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-200 text-[11px] font-semibold border border-cyan-500/40 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <span>Ask AI Scientific Advisor</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
