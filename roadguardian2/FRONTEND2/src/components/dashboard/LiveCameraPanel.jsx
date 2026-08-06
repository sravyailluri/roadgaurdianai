import React, { useState } from 'react';
import { HiVideoCamera, HiArrowsPointingOut, HiPlay, HiPause, HiSignal, HiEye } from 'react-icons/hi2';
import Badge from '../common/Badge';

const LiveCameraPanel = ({ cameras = [] }) => {
  const [selectedCam, setSelectedCam] = useState('CAM-01 [NH-44 KM 210]');
  const [isPlaying, setIsPlaying] = useState(true);

  const videoMap = {
    'CAM-01 [NH-44 KM 210]': '/videos/cam1.mp4',
    'CAM-02 [NH-44 KM 214]': '/videos/cam2.mp4',
    'CAM-03 [NH-48 KM 45]': '/videos/cam3.mp4',
    'CAM-04 [NH-16 KM 180]': '/videos/cam4.mp4',
  };

  const currentVideo = videoMap[selectedCam] || '/videos/cam1.mp4';

  return (
    <div className="bg-[#FCF8F2] p-5 rounded-xl border border-[#E3D4C4] relative overflow-hidden flex flex-col justify-between min-h-[420px] shadow-sm font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] text-[#4B3628]">
      {/* Top Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 z-10 border-b border-[#D5C2B1] pb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[#EFE3D3] border border-[#D5C2B1] text-[#6B4E3D]">
            <HiVideoCamera className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#6B4E3D] flex items-center gap-2">
              LIVE MONITORING FEED
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            </h2>
            <p className="text-xs text-[#7A5A43]">Stream: {selectedCam}</p>
          </div>
        </div>

        {/* Camera Selector & Options */}
        <div className="flex items-center gap-2">
          <select 
            value={selectedCam}
            onChange={(e) => setSelectedCam(e.target.value)}
            className="bg-white border border-[#D5C2B1] text-xs font-mono text-[#4B3628] rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#6B4E3D] font-bold"
          >
            <option>CAM-01 [NH-44 KM 210]</option>
            <option>CAM-02 [NH-44 KM 214]</option>
            <option>CAM-03 [NH-48 KM 45]</option>
            <option>CAM-04 [NH-16 KM 180]</option>
          </select>

          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-lg bg-[#EFE3D3] border border-[#D5C2B1] text-[#6B4E3D] hover:bg-[#E2D2BD] transition-colors cursor-pointer"
          >
            {isPlaying ? <HiPause className="w-4 h-4" /> : <HiPlay className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Video Viewport Area */}
      <div className="relative flex-1 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center min-h-[320px]">
        {isPlaying ? (
          <video 
            src={currentVideo} 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full max-h-[480px] object-cover"
          />
        ) : (
          <div className="text-center font-mono text-slate-400 p-8">
            <HiPause className="w-12 h-12 mx-auto text-amber-400 mb-2" />
            <p className="text-xs font-bold text-white uppercase">Stream Paused</p>
          </div>
        )}

        {/* HUD Top Left Telemetry Overlay */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <Badge variant="active">REC 1080P // 30 FPS</Badge>
          <div className="px-2.5 py-1 rounded bg-black/70 backdrop-blur-xs border border-slate-800 font-mono text-[11px] text-[#A7F3D0]">
            NHAI CCTV // TELEMETRY OK
          </div>
        </div>

        {/* HUD Top Right Overlay */}
        <div className="absolute top-4 right-4 z-10 font-mono text-[11px] text-slate-300 bg-black/70 px-3 py-1 rounded border border-slate-800 backdrop-blur-xs">
          STATUS: <span className="text-[#A7F3D0] font-bold">STREAM ACTIVE</span>
        </div>
      </div>
    </div>
  );
};

export default LiveCameraPanel;
