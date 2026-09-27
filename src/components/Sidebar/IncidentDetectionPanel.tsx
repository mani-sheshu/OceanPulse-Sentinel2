/**
 * OceanPulse Sentinel - Left Sidebar: Incident Detection & Classification Panel
 * Clear, instant visual hierarchy for judges:
 * DETECT -> IDENTIFY -> LOCATE -> TRACK -> PREDICT -> PRIORITIZE
 */

import React from 'react';
import { MarineDebrisAnomaly } from '../../types/marine';
import { 
  ShieldAlert, 
  Activity, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Clock, 
  Layers, 
  Sparkles,
  AlertTriangle,
  Radio,
  FileCheck2
} from 'lucide-react';

interface IncidentDetectionPanelProps {
  activeAnomaly: MarineDebrisAnomaly | null;
  onOpenInspector: () => void;
  onOpenVerification: () => void;
  timeHorizon: 'now' | '24h' | '48h' | '72h';
}

export const IncidentDetectionPanel: React.FC<IncidentDetectionPanelProps> = ({
  activeAnomaly,
  onOpenInspector,
  onOpenVerification,
  timeHorizon,
}) => {
  if (!activeAnomaly) {
    return (
      <aside className="w-80 bg-slate-900/90 border-r border-slate-800 p-4 flex items-center justify-center text-slate-500 text-xs">
        Select an incident to view detection & classification details.
      </aside>
    );
  }

  const isP1 = activeAnomaly.priorityRank === 1;
  const isVerified = activeAnomaly.fieldVerificationStatus === 'confirmed_match' || 
                     activeAnomaly.fieldVerificationStatus === 'false_positive_vegetation' ||
                     activeAnomaly.fieldVerificationStatus === 'false_positive_foam';
  const isDispatched = activeAnomaly.fieldVerificationStatus === 'dispatched';

  // Human friendly material name
  const materialLabels: Record<string, string> = {
    macro_plastic: 'Macro-plastic Polymer Slick',
    fishing_gear_nets: 'Abandoned Fishing Gear / Ghost Nets',
    sargassum_macroalgae: 'Sargassum / Natural Macroalgae',
    sea_foam: 'Natural Sea Foam / Surfactant',
    driftwood_timber: 'Driftwood / Organic Timber',
    unknown_uncertain: 'Unclassified Floating Anomaly',
  };

  const materialName = materialLabels[activeAnomaly.primaryClassification] || activeAnomaly.primaryClassification;

  return (
    <aside className="w-80 sm:w-84 xl:w-92 h-full bg-slate-900/95 border-r border-slate-800 flex flex-col justify-between overflow-y-auto select-none p-4 space-y-4">
      {/* Top Header: Incident Identity */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700">
            {activeAnomaly.id}
          </span>
          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
            isP1 ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
          }`}>
            Priority Rank #{activeAnomaly.priorityRank}
          </span>
        </div>

        <div>
          <h2 className="text-sm sm:text-base font-bold text-white leading-snug">
            {activeAnomaly.name}
          </h2>
          <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
            <MapPin className="w-3 h-3 text-cyan-400 shrink-0" />
            <span>{activeAnomaly.region} • Near {activeAnomaly.nearestPortCity}</span>
          </div>
        </div>
      </div>

      {/* 1. Detection & Classification Core Card */}
      <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-slate-300 border-b border-slate-800/80 pb-1.5">
          <span className="text-cyan-400 flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-cyan-400" />
            1. Detection & Classification
          </span>
          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded">
            L2A BOA Reflectance
          </span>
        </div>

        {/* Primary Classification */}
        <div>
          <div className="text-[10px] text-slate-400 uppercase tracking-wide">Classified Material:</div>
          <div className="text-xs font-bold text-white flex items-center gap-1.5 mt-0.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0"></span>
            <span>{materialName}</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-0.5">
            Spatial resolution: 10m GSD (Sub-pixel aggregate slick)
          </div>
        </div>

        {/* Confidence & Uncertainty */}
        <div className="space-y-1 pt-1">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] text-slate-400">Confidence Level:</span>
            <div className="text-right">
              <span className="text-lg font-mono font-black text-emerald-400">
                {activeAnomaly.confidenceScore}%
              </span>
              <span className="text-[10px] text-slate-400 ml-1">
                (±{activeAnomaly.uncertaintyMargin}%)
              </span>
            </div>
          </div>

          {/* Look-Alike Probability Bar */}
          <div className="space-y-1 pt-0.5">
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Look-Alike Likelihood</span>
              <span className="text-cyan-300 font-mono">
                {(activeAnomaly.lookAlikes.plastic * 100).toFixed(0)}% Plastic • {(activeAnomaly.lookAlikes.vegetation * 100).toFixed(0)}% Veg
              </span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden flex">
              <div 
                className="bg-cyan-500 h-full" 
                style={{ width: `${activeAnomaly.lookAlikes.plastic * 100}%` }}
                title={`Plastic: ${(activeAnomaly.lookAlikes.plastic * 100).toFixed(0)}%`}
              />
              <div 
                className="bg-emerald-500 h-full" 
                style={{ width: `${activeAnomaly.lookAlikes.vegetation * 100}%` }}
                title={`Vegetation: ${(activeAnomaly.lookAlikes.vegetation * 100).toFixed(0)}%`}
              />
              <div 
                className="bg-slate-400 h-full" 
                style={{ width: `${activeAnomaly.lookAlikes.foam * 100}%` }}
                title={`Foam: ${(activeAnomaly.lookAlikes.foam * 100).toFixed(0)}%`}
              />
              <div 
                className="bg-amber-600 h-full" 
                style={{ width: `${activeAnomaly.lookAlikes.driftwood * 100}%` }}
                title={`Driftwood: ${(activeAnomaly.lookAlikes.driftwood * 100).toFixed(0)}%`}
              />
            </div>
          </div>
        </div>

        {/* Estimated Area & Satellite Source */}
        <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800/80 text-[11px]">
          <div>
            <div className="text-[10px] text-slate-400">Estimated Area:</div>
            <div className="font-semibold text-white font-mono">
              ~{activeAnomaly.estimatedAreaHectares.toFixed(2)} ha
            </div>
            <div className="text-[9px] text-slate-500">±{activeAnomaly.areaUncertaintyHectares.toFixed(2)} ha margin</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400">Detection Source:</div>
            <div className="font-semibold text-cyan-300 font-mono truncate">
              Sentinel-2 MSI
            </div>
            <div className="text-[9px] text-slate-500">ESA Copernicus</div>
          </div>
        </div>
      </div>

      {/* 2. Response Prioritization & Threat Card */}
      <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-bold text-slate-300 border-b border-slate-800/80 pb-1.5">
          <span className="text-amber-400 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            2. Field Verification Priority
          </span>
          <span className="font-mono text-xs font-bold text-rose-400">
            Score: {activeAnomaly.priorityScore}/100
          </span>
        </div>

        <p className="text-[11px] text-slate-300 leading-relaxed">
          {activeAnomaly.priorityJustification}
        </p>

        {/* Risk factors summary */}
        <div className="grid grid-cols-2 gap-1.5 text-[10px] text-slate-400 pt-1">
          <div className="bg-slate-900 p-1.5 rounded border border-slate-800">
            <span className="text-slate-500 block">Persistence:</span>
            <span className="font-medium text-slate-200">
              {activeAnomaly.temporalStatus.replace('_', ' ').toUpperCase()}
            </span>
          </div>
          <div className="bg-slate-900 p-1.5 rounded border border-slate-800">
            <span className="text-slate-500 block">Eco Risk:</span>
            <span className="font-medium text-rose-300">
              {activeAnomaly.accumulationHotspots[0]?.ecologicalSensitivity || 'MODERATE'}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Ground Truth Verification Status */}
      <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-slate-400 font-semibold flex items-center gap-1.5">
            <FileCheck2 className="w-3.5 h-3.5 text-emerald-400" />
            Ground Truth Status:
          </span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            isVerified ? 'bg-emerald-500/20 text-emerald-300' : isDispatched ? 'bg-sky-500/20 text-sky-300' : 'bg-slate-800 text-slate-300'
          }`}>
            {isVerified ? 'PATROL CONFIRMED' : isDispatched ? 'PATROL DISPATCHED' : 'AWAITING PATROL'}
          </span>
        </div>

        {activeAnomaly.fieldReport ? (
          <div className="text-[10px] text-slate-300 bg-slate-900 p-2 rounded border border-slate-800 space-y-1">
            <div className="font-semibold text-emerald-400">
              ✓ Logged by: {activeAnomaly.fieldReport.inspector} ({activeAnomaly.fieldReport.vesselOrDrone})
            </div>
            <div className="text-slate-400 italic">
              "{activeAnomaly.fieldReport.visualDescription}"
            </div>
          </div>
        ) : (
          <div className="text-[10px] text-slate-400">
            No patrol inspection recorded yet. Field verification feeds active learning loop.
          </div>
        )}

        <button
          onClick={onOpenVerification}
          className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <Send className="w-3.5 h-3.5 text-cyan-400" />
          <span>{isVerified ? 'Update Field Verification' : 'Log Ground Truth / Dispatch'}</span>
        </button>
      </div>

      {/* Bottom Main Action Button: Deep Science Inspector */}
      <div className="pt-1">
        <button
          onClick={onOpenInspector}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-950 flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Activity className="w-4 h-4" />
          <span>🔬 Deep Science Inspector (Spectral & FDI)</span>
        </button>
      </div>
    </aside>
  );
};
