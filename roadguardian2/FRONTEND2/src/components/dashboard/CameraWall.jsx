import React from 'react';
import { useNavigate } from 'react-router-dom';

const CameraWall = () => {
  const navigate = useNavigate();

  const cameras = [
    { id: 'CAM-01', road: 'NH-44', km: 'KM 210', status: 'LIVE', incident: null, incidentId: 'INC-8920', videoSrc: '/videos/cam1.mp4' },
    { id: 'CAM-02', road: 'NH-44', km: 'KM 214', status: 'LIVE', incident: 'COLLISION', incidentId: 'INC-8921', videoSrc: '/videos/cam2.mp4' },
    { id: 'CAM-03', road: 'NH-44', km: 'KM 219', status: 'LIVE', incident: 'STOPPED VEHICLE', incidentId: 'INC-8919', videoSrc: '/videos/cam3.mp4' },
    { id: 'CAM-04', road: 'NH-44', km: 'KM 223', status: 'LIVE', incident: null, incidentId: 'INC-8918', videoSrc: '/videos/cam4.mp4' },
  ];

  return (
    <div className="bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl p-4 h-full flex flex-col justify-between shadow-sm font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] text-[#4B3628]">
      <div className="flex items-center justify-between border-b border-[#D5C2B1] pb-2 mb-3">
        <h2 className="text-xs font-bold text-[#6B4E3D] uppercase tracking-wider">
          REALTIME CCTV CAMERA MATRIX
        </h2>
        <span className="text-[11px] font-bold text-[#166534] bg-[#E6F4EA] px-2.5 py-0.5 rounded-md border border-[#A7F3D0]">
          4 LIVE HIGHWAY FEEDS
        </span>
      </div>

      {/* 2x2 Large Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
        {cameras.map((cam) => (
          <div 
            key={cam.id} 
            onClick={() => navigate(`/incidents/${cam.incidentId}`)}
            className="border border-[#D5C2B1] rounded-xl overflow-hidden bg-slate-950 flex flex-col justify-between cursor-pointer hover:border-[#6B4E3D] transition-all group shadow-sm relative"
          >
            {/* Header bar per camera */}
            <div className="bg-black/80 backdrop-blur-xs px-3 py-2 flex items-center justify-between text-xs text-white border-b border-slate-800 z-10">
              <div className="font-bold font-mono flex items-center gap-2">
                <span className="text-[#A7F3D0]">{cam.id}</span>
                <span className="text-slate-500">|</span>
                <span>{cam.road}</span>
                <span className="text-slate-500">|</span>
                <span className="text-slate-300">{cam.km}</span>
              </div>
              <div className="flex items-center gap-2">
                {cam.incident && (
                  <span className="bg-[#9B1C1C] text-white font-bold text-[9px] px-2 py-0.5 rounded uppercase font-mono animate-pulse">
                    {cam.incident}
                  </span>
                )}
                <span className="bg-[#166534] text-white font-bold text-[9px] px-2 py-0.5 rounded uppercase font-mono">
                  {cam.status}
                </span>
              </div>
            </div>

            {/* Video Viewport with HTML5 Live CCTV Player */}
            <div className="relative flex-1 min-h-[220px] bg-slate-950 flex items-center justify-center overflow-hidden">
              <video 
                src={cam.videoSrc}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover min-h-[220px]"
              />

              {/* HUD Bounding Box Telemetry Overlay */}
              {cam.incident && (
                <div className="absolute top-12 left-4 p-1.5 rounded bg-red-950/80 border border-red-500 text-red-200 font-mono text-[9px] z-10 backdrop-blur-xs">
                  <span className="font-bold block">⚠️ HAZARD DETECTED</span>
                  <span>IoU Overlap: 94.2%</span>
                </div>
              )}

              {/* Bottom Hover Action Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent text-center text-white text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity z-10">
                Click camera to view full CCTV incident dossier →
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CameraWall;
