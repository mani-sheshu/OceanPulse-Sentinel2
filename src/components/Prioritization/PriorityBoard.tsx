/**
 * OceanPulse Sentinel - Field Verification Priority Board
 * Transparent multi-factor ranking for maritime patrol & drone dispatch:
 * Priority = [ 0.30*Confidence + 0.25*Area + 0.20*Persistence + 0.15*CoastalProximity + 0.10*Ecology ] * 100
 */

import React from 'react';
import { MarineDebrisAnomaly } from '../../types/marine';
import { 
  ShieldAlert, 
  MapPin, 
  Compass, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles,
  ArrowRight,
  TrendingUp,
  SlidersHorizontal
} from 'lucide-react';

interface PriorityBoardProps {
  anomalies: MarineDebrisAnomaly[];
  onSelectAnomaly: (anomaly: MarineDebrisAnomaly) => void;
  onOpenVerification: (anomaly: MarineDebrisAnomaly) => void;
}

export const PriorityBoard: React.FC<PriorityBoardProps> = ({
  anomalies,
  onSelectAnomaly,
  onOpenVerification,
}) => {
  // Sort anomalies by priority rank
  const sortedAnomalies = [...anomalies].sort((a, b) => a.priorityRank - b.priorityRank);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            Field Verification Priority Queue
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Scientifically ranked response queue for maritime patrol, drone reconnaissance, and coastal boom deployment.
          </p>
        </div>

        {/* Priority Formula Explainer Pill */}
        <div className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-[11px] text-slate-300 flex items-center gap-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-cyan-300">P = 0.3(Conf) + 0.25(Area) + 0.2(Persist) + 0.15(CoastRisk) + 0.1(Eco)</span>
        </div>
      </div>

      {/* Priority Cards List */}
      <div className="space-y-3">
        {sortedAnomalies.map((anomaly) => {
          const isP1 = anomaly.priorityRank === 1;
          const isP2 = anomaly.priorityRank === 2;

          return (
            <div
              key={anomaly.id}
              className={`p-4 rounded-xl border transition-all ${
                isP1 
                  ? 'bg-rose-950/20 border-rose-500/40 hover:border-rose-500/70 shadow-lg shadow-rose-950/20' 
                  : isP2
                  ? 'bg-amber-950/20 border-amber-500/30 hover:border-amber-500/60'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-md text-xs font-black font-mono ${
                      isP1 ? 'bg-rose-500 text-white' : isP2 ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}>
                      PRIORITY {anomaly.priorityRank}
                    </span>
                    <span className="font-mono text-xs text-cyan-400 font-semibold">{anomaly.id}</span>
                    <span className="text-xs text-slate-400 font-medium">• {anomaly.region}</span>
                  </div>

                  <h3 className="text-sm font-bold text-white hover:text-cyan-300 cursor-pointer transition-colors"
                      onClick={() => onSelectAnomaly(anomaly)}>
                    {anomaly.name}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed max-w-2xl pt-0.5">
                    <span className="font-semibold text-slate-400">Why Prioritized: </span>
                    {anomaly.priorityJustification}
                  </p>
                </div>

                {/* Score & Actions */}
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-2xl font-black font-mono text-white">
                      {anomaly.priorityScore}<span className="text-xs font-normal text-slate-400">/100</span>
                    </div>
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">Priority Index</div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <button
                      onClick={() => onSelectAnomaly(anomaly)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center justify-center gap-1 transition-colors"
                    >
                      <span>Analyze</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onOpenVerification(anomaly)}
                      className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow transition-colors flex items-center justify-center gap-1"
                    >
                      <Send className="w-3 h-3" />
                      <span>Dispatch</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Metrics Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 pt-3 border-t border-slate-800/80 text-[11px]">
                <div className="flex justify-between sm:justify-start sm:gap-2">
                  <span className="text-slate-400">Confidence:</span>
                  <span className="font-mono font-bold text-emerald-400">{anomaly.confidenceScore}% (±{anomaly.uncertaintyMargin}%)</span>
                </div>
                <div className="flex justify-between sm:justify-start sm:gap-2">
                  <span className="text-slate-400">Affected Area:</span>
                  <span className="font-mono font-bold text-slate-200">{anomaly.estimatedAreaHectares} ha</span>
                </div>
                <div className="flex justify-between sm:justify-start sm:gap-2">
                  <span className="text-slate-400">Status:</span>
                  <span className="font-semibold text-cyan-300 capitalize">{anomaly.temporalStatus.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between sm:justify-start sm:gap-2">
                  <span className="text-slate-400">Top Stranding Risk:</span>
                  <span className="font-bold text-rose-400">{anomaly.accumulationHotspots[0]?.probabilityPercent || 0}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
