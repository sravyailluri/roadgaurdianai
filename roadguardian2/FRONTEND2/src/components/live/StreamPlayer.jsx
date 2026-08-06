import React, { useState } from 'react';
import { HiVideoCamera, HiSignal, HiStop, HiPlay, HiExclamationTriangle, HiArrowPath } from 'react-icons/hi2';
import visionService from '../../services/visionService';
import Badge from '../common/Badge';

const StreamPlayer = () => {
  const [selectedCam, setSelectedCam] = useState('CAM-01 [NH-44 KM 210]');
  const [activeStream, setActiveStream] = useState('video'); // 'video', 'webcam', 'rtsp'
  const [rtspInput, setRtspInput] = useState('rtsp://live.roadguardian.io/stream/cam1');
  const [showRtspInput, setShowRtspInput] = useState(false);

  const videoMap = {
    'CAM-01 [NH-44 KM 210]': '/videos/cam1.mp4',
    'CAM-02 [NH-44 KM 214]': '/videos/cam2.mp4',
    'CAM-03 [NH-48 KM 45]': '/videos/cam3.mp4',
    'CAM-04 [NH-16 KM 180]': '/videos/cam4.mp4',
  };

  const currentVideo = videoMap[selectedCam] || '/videos/cam1.mp4';

  const handleConnectWebcam = () => {
    setActiveStream('webcam');
    setShowRtspInput(false);
  };

  const handleConnectRtsp = (e) => {
    if (e) e.preventDefault();
    if (!rtspInput) return;
    setActiveStream('rtsp');
    setShowRtspInput(false);
  };

  const handleSwitchToVideo = (camName) => {
    setSelectedCam(camName);
    setActiveStream('video');
    setShowRtspInput(false);
  };

  return (
    <div className="bg-[#FCF8F2] text-[#4B3628] p-5 rounded-xl border border-[#E3D4C4] space-y-4 shadow-sm font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8C3AF] pb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[#EFE3D3] border border-[#D5C2B1] text-[#6B4E3D]">
            <HiVideoCamera className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#6B4E3D] uppercase tracking-wide flex items-center gap-2">
              REALTIME CCTV STREAM PLAYER
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </h2>
            <p className="text-xs text-[#7A5A43]">
              Live MJPEG CCTV Video Stream powered by OpenCV & Ultralytics YOLO Perception.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Camera Video Selector Dropdown */}
          <select 
            value={selectedCam}
            onChange={(e) => handleSwitchToVideo(e.target.value)}
            className="bg-white border border-[#D5C2B1] text-xs font-mono text-[#4B3628] rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#6B4E3D] font-bold"
          >
            <option value="CAM-01 [NH-44 KM 210]">📹 CAM-01 [NH-44 KM 210]</option>
            <option value="CAM-02 [NH-44 KM 214]">📹 CAM-02 [NH-44 KM 214]</option>
            <option value="CAM-03 [NH-48 KM 45]">📹 CAM-03 [NH-48 KM 45]</option>
            <option value="CAM-04 [NH-16 KM 180]">📹 CAM-04 [NH-16 KM 180]</option>
          </select>

          <button
            onClick={handleConnectWebcam}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeStream === 'webcam' ? 'bg-[#6B4E3D] text-white shadow' : 'bg-[#EFE3D3] border border-[#D5C2B1] text-[#6B4E3D]'
            }`}
          >
            <HiVideoCamera className="w-4 h-4" /> Live Webcam
          </button>
          
          <button
            onClick={() => setShowRtspInput(!showRtspInput)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeStream === 'rtsp' ? 'bg-[#6B4E3D] text-white shadow' : 'bg-[#EFE3D3] border border-[#D5C2B1] text-[#6B4E3D]'
            }`}
          >
            <HiSignal className="w-4 h-4 text-[#8A634C]" /> Connect RTSP
          </button>
        </div>
      </div>

      {showRtspInput && (
        <form onSubmit={handleConnectRtsp} className="p-3 rounded-lg bg-white border border-[#D5C2B1] flex items-center gap-3">
          <input
            type="text"
            placeholder="Enter RTSP Stream URL (e.g. rtsp://192.168.1.100:554/live)"
            value={rtspInput}
            onChange={(e) => setRtspInput(e.target.value)}
            className="flex-1 bg-white border border-[#D5C2B1] text-xs font-mono text-[#4B3628] rounded p-2 focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#6B4E3D] hover:bg-[#5A3E2E] text-white font-semibold text-xs shadow transition-colors cursor-pointer"
          >
            Start RTSP
          </button>
        </form>
      )}

      <div className="relative rounded-lg bg-slate-950 border border-slate-800 overflow-hidden min-h-[420px] flex items-center justify-center">
        {activeStream === 'video' && (
          <video 
            src={currentVideo} 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full max-h-[550px] object-cover"
          />
        )}

        {activeStream === 'webcam' && (
          <img 
            src={visionService.getWebcamStreamUrl()} 
            alt="Live Webcam Feed" 
            className="w-full h-full max-h-[550px] object-contain"
          />
        )}

        {activeStream === 'rtsp' && (
          <img 
            src={visionService.getRtspStreamUrl(rtspInput)} 
            alt="RTSP Stream Feed" 
            className="w-full h-full max-h-[550px] object-contain"
          />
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
          FEED: <span className="text-[#A7F3D0] font-bold">{selectedCam}</span>
        </div>
      </div>
    </div>
  );
};

export default StreamPlayer;
