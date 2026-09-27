/**
 * OceanPulse Sentinel - Human-in-the-Loop Field Verification Portal
 * Implements Section 13: Real-time maritime ground-truth capture,
 * False-positive logging, and Active Learning dataset curation.
 */

import React, { useState } from 'react';
import { MarineDebrisAnomaly, FloatingMaterialClass } from '../../types/marine';
import { 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Send, 
  Ship, 
  Camera, 
  MapPin, 
  ShieldCheck, 
  RotateCcw,
  Sparkles,
  Database
} from 'lucide-react';

interface VerificationModalProps {
  anomaly: MarineDebrisAnomaly | null;
  onClose: () => void;
  onSubmitVerification: (updatedAnomaly: MarineDebrisAnomaly) => void;
}

export const VerificationModal: React.FC<VerificationModalProps> = ({
  anomaly,
  onClose,
  onSubmitVerification,
}) => {
  if (!anomaly) return null;

  const [inspectorName, setInspectorName] = useState('ICGS Varun - Patrol Wing (Coast Guard)');
  const [vesselType, setVesselType] = useState('Fast Patrol Vessel (FPV) + Drone Scout');
  const [observedClass, setObservedClass] = useState<FloatingMaterialClass>('macro_plastic');
  const [description, setDescription] = useState(
    'Encountered aggregated polyethylene packaging films and container strapping bands aligned along windrow convergence line. Minimal biofouling observed.'
  );
  const [photoUploaded, setPhotoUploaded] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Check whether field result matches or contradicts the AI model
  const isMatch = observedClass === anomaly.primaryClassification;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let newStatus: MarineDebrisAnomaly['fieldVerificationStatus'] = 'confirmed_match';
    if (!isMatch) {
      if (observedClass === 'sargassum_vegetation') {
        newStatus = 'false_positive_vegetation';
      } else if (observedClass === 'sea_foam') {
        newStatus = 'false_positive_foam';
      } else {
        newStatus = 'inconclusive';
      }
    }

    const updated: MarineDebrisAnomaly = {
      ...anomaly,
      fieldVerificationStatus: newStatus,
      fieldReport: {
        verifiedAt: new Date().toISOString(),
        inspector: inspectorName,
        vesselOrDrone: vesselType,
        groundTruthClass: observedClass,
        visualDescription: description,
        photoAttached: photoUploaded,
      },
    };

    onSubmitVerification(updated);
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Ship className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Human-in-the-Loop Field Ground-Truth</h2>
              <p className="text-xs text-slate-400 font-mono">Incident ID: {anomaly.id} ({anomaly.name})</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
            {/* AI Prediction summary card */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                AI Satellite Prediction Baseline
              </div>
              <div className="flex justify-between items-center text-xs">
                <div>
                  <span className="text-slate-400">Class: </span>
                  <span className="font-bold text-cyan-300 capitalize">{anomaly.primaryClassification.replace('_', ' ')}</span>
                </div>
                <div>
                  <span className="text-slate-400">Confidence: </span>
                  <span className="font-bold text-emerald-400">{anomaly.confidenceScore}%</span>
                </div>
                <div>
                  <span className="text-slate-400">FDI Value: </span>
                  <span className="font-mono text-white">{anomaly.fdiValue.toFixed(3)}</span>
                </div>
              </div>
            </div>

            {/* Field Unit Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-slate-300 font-semibold">Maritime Patrol Unit / Inspector</label>
                <input
                  type="text"
                  value={inspectorName}
                  onChange={(e) => setInspectorName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:border-cyan-500 focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-semibold">Deployment Platform</label>
                <input
                  type="text"
                  value={vesselType}
                  onChange={(e) => setVesselType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:border-cyan-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Observed Material Radio Selector */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-semibold">Actual Material Observed In-Situ</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'macro_plastic', label: 'Confirmed Macroplastic Debris', color: 'border-cyan-500/40 text-cyan-300' },
                  { id: 'sargassum_vegetation', label: 'Floating Sargassum / Algae', color: 'border-emerald-500/40 text-emerald-300' },
                  { id: 'sea_foam', label: 'Sea Foam / Wave Whitecaps', color: 'border-slate-500/40 text-slate-300' },
                  { id: 'fishing_gear_nets', label: 'Discarded Net / Ghost Gear', color: 'border-amber-500/40 text-amber-300' },
                  { id: 'driftwood_natural', label: 'Driftwood / Natural Flotsam', color: 'border-amber-700/40 text-amber-400' },
                  { id: 'unknown_uncertain', label: 'Clean Water (Pure False Alarm)', color: 'border-rose-500/40 text-rose-300' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setObservedClass(item.id as FloatingMaterialClass)}
                    className={`p-2.5 rounded-lg border text-left transition-all ${
                      observedClass === item.id
                        ? 'bg-slate-800 border-cyan-400 shadow-sm font-bold text-white'
                        : `bg-slate-950/60 ${item.color} hover:bg-slate-800`
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${observedClass === item.id ? 'bg-cyan-400' : 'bg-slate-600'}`}></span>
                      <span className="text-[11px]">{item.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Description */}
            <div className="space-y-1">
              <label className="text-slate-300 font-semibold">Visual Inspection Observations</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>

            {/* Photo Attachment Toggle */}
            <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-lg border border-slate-800">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-cyan-400" />
                <span className="text-slate-300">Geotagged Drone/Patrol Photo Attached</span>
              </div>
              <input
                type="checkbox"
                checked={photoUploaded}
                onChange={(e) => setPhotoUploaded(e.target.checked)}
                className="rounded border-slate-700 text-cyan-500 focus:ring-cyan-500"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold flex items-center gap-1.5 shadow-lg shadow-cyan-900/40"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit to Active Learning Queue</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">Ground-Truth Logged Successfully</h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                {isMatch ? (
                  <span className="text-emerald-400 font-semibold">
                    Prediction Match (True Positive): AI model correctly identified {observedClass.replace('_', ' ')}. Confidence weights reinforced.
                  </span>
                ) : (
                  <span className="text-amber-400 font-semibold">
                    False Positive Logged: AI predicted {anomaly.primaryClassification.replace('_', ' ')}, but patrol confirmed {observedClass.replace('_', ' ')}. Spectral sample queued for retuning.
                  </span>
                )}
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-slate-400 text-left space-y-1">
              <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" />
                <span>Active Learning Pipeline Status:</span>
              </div>
              <div>• Spectrogram stored in GeoJSON verification registry.</div>
              <div>• Sample tagged for post-hackathon UNet / Random Forest fine-tuning.</div>
              <div>• Operational notification broadcast to State Disaster Management Authority (SDMA).</div>
            </div>

            <button
              onClick={onClose}
              className="px-6 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
