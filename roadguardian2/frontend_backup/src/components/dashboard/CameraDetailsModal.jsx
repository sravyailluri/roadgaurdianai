import React from 'react';
import { HiXMark, HiVideoCamera, HiCheckCircle } from 'react-icons/hi2';

const CameraDetailsModal = ({ camera, onClose }) => {
  if (!camera) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white border border-slate-300 rounded max-w-lg w-full p-5 space-y-4 text-slate-900 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-blue-50 border border-blue-200 text-blue-600">
              <HiVideoCamera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-sans text-slate-900">{camera.name}</h3>
              <p className="text-xs font-mono text-slate-500">Camera ID: {camera.id} | Highway: {camera.highway}</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 rounded bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
          >
            <HiXMark className="w-5 h-5" />
          </button>
        </div>

        {/* Details Table */}
        <div className="grid grid-cols-2 gap-3 text-xs font-mono">
          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold">Kilometer Marker</span>
            <p className="font-bold text-blue-700">{camera.km_marker}</p>
          </div>

          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold">Status</span>
            <div className="flex items-center gap-1.5 text-emerald-700 font-bold">
              <HiCheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{camera.status}</span>
            </div>
          </div>

          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold">GPS Coordinates</span>
            <p className="text-slate-800 font-medium">{camera.gps || '28.6139° N, 77.2090° E'}</p>
          </div>

          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold">Stream Resolution</span>
            <p className="text-slate-800 font-medium">{camera.fps || '60 FPS'} // 1080P</p>
          </div>
        </div>

        {/* Live Perception Counts */}
        <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-2 text-xs font-mono">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">Telemetry Metrics</span>
          <div className="flex items-center justify-between text-slate-800 font-medium">
            <span>Tracked Vehicles: <strong className="text-blue-700 font-bold">{camera.vehicles || 4}</strong></span>
            <span>Tracked Persons: <strong className="text-amber-700 font-bold">{camera.persons || 0}</strong></span>
          </div>
          <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-slate-600 text-[11px]">
            <span>Current Incident: <strong className="text-emerald-700 font-bold">CLEAR</strong></span>
            <span>RTSP: <code className="text-slate-500">rtsp://nh44-cctv.gov.in/{camera.id.toLowerCase()}</code></span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-1">
          <button 
            onClick={onClose} 
            className="px-4 py-1.5 rounded bg-slate-200 hover:bg-slate-300 font-mono text-xs text-slate-800 font-medium transition-colors"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CameraDetailsModal;
