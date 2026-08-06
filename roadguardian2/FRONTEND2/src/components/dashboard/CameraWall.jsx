import React from 'react';
import { useNavigate } from 'react-router-dom';

const CameraWall = () => {
  const navigate = useNavigate();

  const cameras = [
    { id: 'CAM-01', road: 'NH-44', km: 'KM 210', status: 'LIVE', incident: null, incidentId: 'INC-8920' },
    { id: 'CAM-02', road: 'NH-44', km: 'KM 214', status: 'LIVE', incident: 'COLLISION', incidentId: 'INC-8921' },
    { id: 'CAM-03', road: 'NH-44', km: 'KM 219', status: 'LIVE', incident: 'STOPPED VEHICLE', incidentId: 'INC-8919' },
    { id: 'CAM-04', road: 'NH-44', km: 'KM 223', status: 'LIVE', incident: null, incidentId: 'INC-8918' },
  ];

  return (
    <div className="bg-white border border-slate-300 rounded p-4 h-full flex flex-col justify-between shadow-xs font-[Segoe_UI,Aptos,Trebuchet_MS,Arial,sans-serif]">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
        <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide">
          CCTV Camera Grid
        </h2>
        <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
          4 LIVE FEEDS
        </span>
      </div>

      {/* 2x2 Large Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        {cameras.map((cam) => (
          <div 
            key={cam.id} 
            onClick={() => navigate(`/incidents/${cam.incidentId}`)}
            className="border border-slate-300 rounded overflow-hidden bg-black flex flex-col justify-between cursor-pointer hover:border-slate-600 transition-colors group"
          >
            {/* Header bar per camera */}
            <div className="bg-black px-3 py-2 flex items-center justify-between text-xs text-white border-b border-slate-700">
              <div className="font-bold flex items-center gap-2">
                <span>{cam.id}</span>
                <span className="text-slate-300">|</span>
                <span>{cam.road}</span>
                <span className="text-slate-300">|</span>
                <span className="text-slate-200">{cam.km}</span>
              </div>
              <div className="flex items-center gap-2">
                {cam.incident && (
                  <span className="bg-red-600 text-white font-bold text-[10px] px-2 py-0.5 rounded">
                    {cam.incident}
                  </span>
                )}
                <span className="bg-emerald-600 text-white font-bold text-[10px] px-2 py-0.5 rounded">
                  {cam.status}
                </span>
              </div>
            </div>

            {/* Video Viewport */}
            <div className="flex-1 min-h-[220px] bg-black flex flex-col items-center justify-center text-white p-4">
              <p className="text-sm font-semibold text-white">{cam.id} — {cam.road} {cam.km}</p>
              <p className="text-xs text-slate-200 mt-2 font-medium group-hover:underline">Click camera to view incident dossier →</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CameraWall;
