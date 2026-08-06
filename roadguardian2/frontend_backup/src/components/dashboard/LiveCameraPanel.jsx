import React, { useState } from 'react';
import { HiVideoCamera, HiArrowsPointingOut, HiPlay, HiPause, HiSignal, HiEye } from 'react-icons/hi2';
import Badge from '../common/Badge';

const LiveCameraPanel = ({ cameras = [] }) => {
  const [selectedCam, setSelectedCam] = useState('CAM-01 [I-95 North Mile 42]');
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 relative overflow-hidden flex flex-col justify-between min-h-[420px]">
      {/* Top Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <HiVideoCamera className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold font-mono tracking-wide text-white flex items-center gap-2">
              LIVE MONITORING FEED
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            </h2>
            <p className="text-xs text-slate-400 font-mono">Stream: {selectedCam}</p>
          </div>
        </div>

        {/* Camera Selector & Options */}
        <div className="flex items-center gap-2">
          <select 
            value={selectedCam}
            onChange={(e) => setSelectedCam(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-cyan-500"
          >
            {cameras.length > 0 ? (
              cameras.map((c) => (
                <option key={c.id} value={c.camera_name}>{c.camera_name}</option>
              ))
            ) : (
              <>
                <option>CAM-01 [I-95 North Mile 42]</option>
                <option>CAM-02 [I-95 South Mile 45]</option>
                <option>CAM-03 [US-1 East Junction]</option>
                <option>CAM-04 [I-495 Beltway Inner]</option>
              </>
            )}
          </select>

          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors"
          >
            {isPlaying ? <HiPause className="w-4 h-4" /> : <HiPlay className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Video Viewport Area (High-Tech HUD Placeholder) */}
      <div className="relative flex-1 rounded-xl bg-slate-950 border border-slate-800/80 overflow-hidden flex items-center justify-center min-h-[300px]">
        {/* HUD Background Grid & Scanline */}
        <div className="absolute inset-0 bg-hud-grid opacity-30 pointer-events-none" />
        <div className="absolute inset-0 scanline pointer-events-none opacity-40" />

        {/* HUD Crosshairs Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <div className="w-48 h-48 border border-cyan-500 rounded-full flex items-center justify-center">
            <div className="w-32 h-32 border border-cyan-400 border-dashed rounded-full" />
          </div>
          <div className="absolute w-full h-[1px] bg-cyan-500/30" />
          <div className="absolute h-full w-[1px] bg-cyan-500/30" />
        </div>

        {/* HUD Top Left Telemetry Overlay */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <Badge variant="critical">REC 1080P // 60 FPS</Badge>
          <div className="px-2 py-1 rounded bg-black/60 backdrop-blur-sm border border-slate-800 font-mono text-[11px] text-cyan-400">
            LAT: 38.8951 N | LON: -77.0364 W
          </div>
        </div>

        {/* HUD Top Right Overlay */}
        <div className="absolute top-4 right-4 z-10 font-mono text-[11px] text-slate-400 bg-black/60 px-3 py-1 rounded border border-slate-800">
          STATUS: <span className="text-emerald-400 font-bold">STREAM ACTIVE</span>
        </div>

        {/* Mock Simulated Traffic / Object Bounding Box Overlay */}
        <div className="absolute bottom-16 left-1/3 p-3 rounded border-2 border-cyan-400/80 bg-cyan-500/10 backdrop-blur-xs font-mono text-[10px] text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] pointer-events-none animate-pulse">
          <div className="flex items-center justify-between gap-2 border-b border-cyan-400/30 pb-1 mb-1">
            <span>[TRACK_ID #TRK-9821]</span>
            <span className="text-emerald-400">CAR 98.4%</span>
          </div>
          <div>SPD: 64.2 MPH | LANE 2</div>
        </div>

        {/* Center Main Placeholder Text */}
        <div className="z-10 text-center px-4">
          <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-3 text-cyan-400 shadow-glow-cyan">
            <HiEye className="w-8 h-8 animate-pulse" />
          </div>
          <h3 className="text-lg font-bold font-mono text-white tracking-wide">
            LIVE HIGHWAY MONITORING FEED
          </h3>
          <p className="text-xs text-slate-400 font-mono mt-1 max-w-md">
            YOLO Object Detection & ByteTrack tracking modules will process real-time RTSP frames in phase 2.
          </p>
        </div>

        {/* HUD Bottom Telemetry Bar */}
        <div className="absolute bottom-0 inset-x-0 h-10 bg-black/80 backdrop-blur-md border-t border-slate-800 px-4 flex items-center justify-between text-[11px] font-mono text-slate-400 z-10">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-300">
              <HiSignal className="w-4 h-4 text-emerald-400" /> BANDWIDTH: 4.8 Mbps
            </span>
            <span className="hidden sm:inline">CODEC: H.264 / RTSP</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-cyan-400">AI DETECTOR: READY</span>
            <button className="text-slate-400 hover:text-white transition-colors">
              <HiArrowsPointingOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveCameraPanel;
