import React from 'react';
import { HiMapPin, HiExclamationTriangle, HiCheckCircle } from 'react-icons/hi2';

const HighwayMapPanel = () => {
  const cameraStations = [
    { id: 'CAM-01', km: 'KM 210', status: 'Online', left: '15%' },
    { id: 'CAM-02', km: 'KM 214', status: 'Online', left: '38%' },
    { id: 'CAM-03', km: 'KM 219', status: 'Online', left: '62%' },
    { id: 'CAM-04', km: 'KM 223', status: 'Online', left: '88%' },
  ];

  return (
    <div className="bg-white p-4 rounded border border-slate-300 space-y-3 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
        <div className="flex items-center gap-2">
          <HiMapPin className="w-5 h-5 text-blue-600" />
          <h2 className="text-sm font-bold font-sans text-slate-900 uppercase tracking-wide">
            NH-44 HIGHWAY CORRIDOR GEOSPATIAL MAP (SECTOR NORTH)
          </h2>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-emerald-700 font-bold">
          <HiCheckCircle className="w-4 h-4 text-emerald-600" /> ROAD STATUS: NORMAL
        </div>
      </div>

      {/* Schematic Corridor Map */}
      <div className="relative h-40 rounded bg-slate-100 border border-slate-300 p-3 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 font-medium z-10">
          <span>HIGHWAY: NH-44 [KM 210 - KM 223]</span>
          <span>SPEED LIMIT: 80 KM/H</span>
        </div>

        {/* Road Representation */}
        <div className="relative h-14 bg-slate-800 border-y-2 border-amber-500 my-auto flex items-center justify-between px-6 z-10">
          <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-slate-500 pointer-events-none" />

          {cameraStations.map((cam) => (
            <div 
              key={cam.id} 
              style={{ left: cam.left }} 
              className="absolute -top-3 -translate-x-1/2 flex flex-col items-center cursor-pointer"
            >
              <div className="w-6 h-6 rounded-full bg-blue-700 border-2 border-white flex items-center justify-center text-white text-[10px] font-bold font-mono shadow-xs">
                {cam.id.replace('CAM-0', '')}
              </div>
              <span className="text-[9px] font-mono text-slate-700 mt-0.5 bg-white px-1 rounded border border-slate-300 font-bold">
                {cam.km}
              </span>
            </div>
          ))}

          {/* Incident Marker on KM 214 */}
          <div className="absolute top-1 left-[40%] -translate-x-1/2 flex items-center gap-1 bg-red-100 border border-red-400 text-red-800 px-2 py-0.5 rounded text-[10px] font-mono font-bold shadow-xs">
            <HiExclamationTriangle className="w-3.5 h-3.5 text-red-600" />
            <span>INCIDENT #INC-02 (KM 214)</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-slate-600 z-10 pt-1">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block"/> CCTV Station</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-red-600 inline-block"/> Incident Hotspot</span>
          </div>
          <span>GPS SYNC: 1000ms</span>
        </div>
      </div>
    </div>
  );
};

export default HighwayMapPanel;
