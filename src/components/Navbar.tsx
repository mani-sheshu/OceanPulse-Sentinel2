/**
 * OceanPulse Sentinel - Top Navigation Bar
 */

import React from 'react';
import { 
  ShieldAlert, 
  Sparkles, 
  BookOpen, 
  MapPin, 
  Radio, 
  Send, 
  Activity, 
  SlidersHorizontal,
  Compass,
  Layers,
  Award
} from 'lucide-react';
import { MarineDebrisAnomaly } from '../types/marine';

interface NavbarProps {
  anomalies: MarineDebrisAnomaly[];
  activeAnomaly: MarineDebrisAnomaly | null;
  onSelectAnomaly: (anomaly: MarineDebrisAnomaly) => void;
  onOpenMasterDossier: () => void;
  onOpenAiAssistant: () => void;
  currentView: 'map' | 'priority_board';
  setCurrentView: (view: 'map' | 'priority_board') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  anomalies,
  activeAnomaly,
  onSelectAnomaly,
  onOpenMasterDossier,
  onOpenAiAssistant,
  currentView,
  setCurrentView,
}) => {
  const p1Count = anomalies.filter(a => a.priorityRank === 1).length;

  return (
    <header className="h-16 bg-slate-950 border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between select-none z-20">
      {/* Brand & Basin Selector */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-900/40">
            <Radio className="w-5 h-5 animate-pulse text-cyan-200" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-sm sm:text-base tracking-tight text-white">
                OceanPulse <span className="text-cyan-400 font-mono">SENTINEL</span>
              </span>
              <span className="hidden md:inline-block px-1.5 py-0.2 rounded bg-cyan-950 border border-cyan-800 text-[10px] text-cyan-300 font-mono">
                v2.6 • S2 MSI
              </span>
            </div>
            <div className="text-[10px] text-slate-400 hidden sm:block">
              Marine Floating Material Intelligence & Drift Response
            </div>
          </div>
        </div>

        {/* Operational Incident Switcher */}
        <div className="hidden lg:flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <MapPin className="w-3.5 h-3.5 text-slate-500 ml-1.5" />
          <select
            value={activeAnomaly?.id || ''}
            onChange={(e) => {
              const selected = anomalies.find(a => a.id === e.target.value);
              if (selected) onSelectAnomaly(selected);
            }}
            className="bg-transparent text-xs text-slate-200 font-medium focus:outline-none pr-3 py-1 cursor-pointer"
          >
            {anomalies.map((anom) => (
              <option key={anom.id} value={anom.id} className="bg-slate-900 text-white">
                {anom.id}: {anom.nearestPortCity} ({anom.primaryClassification.replace('_', ' ')})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Center Operational Status Badges */}
      <div className="hidden xl:flex items-center gap-2 text-xs">
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Copernicus L2A: <strong className="text-white">Active</strong></span>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
          <span className="text-slate-400">Drift Model:</span>
          <strong className="text-cyan-300 font-mono">INCOIS OSF / Leeway 2.5%</strong>
        </div>

        {p1Count > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 font-semibold">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            <span>{p1Count} P1 Stranding Alert</span>
          </div>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2">
        {/* View Switcher: Map vs Priority Queue */}
        <div className="flex bg-slate-900 p-0.5 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setCurrentView('map')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 font-medium ${
              currentView === 'map' ? 'bg-cyan-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">GIS Operations</span>
          </button>
          <button
            onClick={() => setCurrentView('priority_board')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 font-medium ${
              currentView === 'priority_board' ? 'bg-cyan-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            <span>Priority Queue ({anomalies.length})</span>
          </button>
        </div>

        {/* Master 24-Section Dossier Button */}
        <button
          onClick={onOpenMasterDossier}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-800 hover:border-cyan-400/40 transition-all cursor-pointer"
          title="Open complete 24-section research dossier, red-team Q&A, and pitch scripts"
        >
          <Award className="w-4 h-4 text-cyan-400" />
          <span className="hidden md:inline">Jury Blueprint</span>
        </button>

        {/* AI Advisor Assistant Trigger */}
        <button
          onClick={onOpenAiAssistant}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-cyan-950 transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Advisor</span>
        </button>
      </div>
    </header>
  );
};
