import React from 'react';
import { 
  HiSpeakerWave, 
  HiArrowPathRoundedSquare, 
  HiShieldExclamation, 
  HiMap, 
  HiFilm, 
  HiExclamationCircle 
} from 'react-icons/hi2';
import Badge from '../common/Badge';

const MultimodalWidgets = ({ status = {} }) => {
  return (
    <div className="bg-white p-4 rounded border border-slate-300 space-y-3 shadow-xs font-mono">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
        <h2 className="text-sm font-bold font-sans text-slate-900 uppercase tracking-wide">
          MULTIMODAL INFRASTRUCTURE TELEMETRY (MIRE ARCHITECTURE)
        </h2>
        <span className="text-[11px] font-mono text-slate-500 font-bold">SYSTEM STATUS</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
        <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800 flex items-center gap-1.5">
              <HiSpeakerWave className="w-4 h-4 text-blue-600" /> Audio Engine
            </span>
            <Badge variant="info">Standby</Badge>
          </div>
          <p className="text-[11px] text-slate-600 font-sans">
            {status.audio_engine || 'ACTIVE // ACOUSTIC SIREN & CRASH MONITOR'}
          </p>
          <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-200">
            <span>NOISE: 55.2 dB</span>
            <span className="text-emerald-700 font-bold">EVENTS: QUIET</span>
          </div>
        </div>

        <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800 flex items-center gap-1.5">
              <HiArrowPathRoundedSquare className="w-4 h-4 text-emerald-600" /> Fusion Status
            </span>
            <Badge variant="active">100% Sync</Badge>
          </div>
          <p className="text-[11px] text-slate-600 font-sans">
            {status.fusion_engine || 'SYNCHRONIZED (100% // 4ms LATENCY)'}
          </p>
          <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-200">
            <span>DRIFT: &lt; 4.2ms</span>
            <span className="text-blue-700 font-bold">WEIGHT: 0.6 / 0.4</span>
          </div>
        </div>

        <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800 flex items-center gap-1.5">
              <HiShieldExclamation className="w-4 h-4 text-amber-600" /> Vehicle of Interest
            </span>
            <Badge variant="unverified">Clear</Badge>
          </div>
          <p className="text-[11px] text-slate-600 font-sans">
            {status.vehicle_of_interest || 'NONE DETECTED'}
          </p>
          <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-200">
            <span>TARGET TRACK: --</span>
            <span className="text-slate-600">REASON: NONE</span>
          </div>
        </div>

        <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800 flex items-center gap-1.5">
              <HiMap className="w-4 h-4 text-blue-600" /> Scene Summary
            </span>
            <Badge variant="active">Normal Flow</Badge>
          </div>
          <p className="text-[11px] text-slate-600 font-sans">
            {status.scene_understanding || 'NORMAL CORRIDOR TRAFFIC FLOW'}
          </p>
          <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-200">
            <span>BLOCKAGE: NONE</span>
            <span className="text-slate-600">PEDESTRIAN: CLEAR</span>
          </div>
        </div>

        <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800 flex items-center gap-1.5">
              <HiFilm className="w-4 h-4 text-emerald-600" /> Evidence Timeline
            </span>
            <Badge variant="info">5s / 5s</Badge>
          </div>
          <p className="text-[11px] text-slate-600 font-sans">
            {status.evidence_buffer || 'PRE-ROLL: 5s | POST-ROLL: 5s'}
          </p>
          <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-200">
            <span>BUFFER FPS: 30</span>
            <span className="text-emerald-700 font-bold">STORE READY</span>
          </div>
        </div>

        <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800 flex items-center gap-1.5">
              <HiExclamationCircle className="w-4 h-4 text-red-600" /> Collision Risk
            </span>
            <Badge variant="info">0.0% Prob</Badge>
          </div>
          <p className="text-[11px] text-slate-600 font-sans">
            NO COLLISION HAZARDS DETECTED
          </p>
          <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-200">
            <span>TTI ESTIMATE: N/A</span>
            <span className="text-emerald-700 font-bold">SAFE CORRIDOR</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultimodalWidgets;
