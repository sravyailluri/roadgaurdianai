import React, { useState } from 'react';
import { HiVideoCamera, HiSignal, HiStop, HiPlay, HiExclamationTriangle } from 'react-icons/hi2';
import visionService from '../../services/visionService';
import Badge from '../common/Badge';

const StreamPlayer = () => {
  const [activeStream, setActiveStream] = useState(null);
  const [streamUrl, setStreamUrl] = useState('');
  const [rtspInput, setRtspInput] = useState('rtsp://live.roadguardian.io/stream/cam1');
  const [showRtspInput, setShowRtspInput] = useState(false);

  const handleConnectWebcam = () => {
    setActiveStream('webcam');
    setStreamUrl(visionService.getWebcamStreamUrl());
    setShowRtspInput(false);
  };

  const handleConnectRtsp = (e) => {
    if (e) e.preventDefault();
    if (!rtspInput) return;
    setActiveStream('rtsp');
    setStreamUrl(visionService.getRtspStreamUrl(rtspInput));
    setShowRtspInput(false);
  };

  const handleStopStream = () => {
    setActiveStream(null);
    setStreamUrl('');
  };

  return (
    <div className="bg-[#111111] text-white p-5 rounded border border-slate-700 space-y-4 shadow-xs font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded bg-slate-800 border border-slate-600 text-slate-200">
            <HiVideoCamera className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white uppercase tracking-wide">
              REALTIME CCTV STREAM PLAYER
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              Live MJPEG Video Stream powered by OpenCV & Ultralytics YOLO Perception.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {activeStream ? (
            <button
              onClick={handleStopStream}
              className="px-3.5 py-1.5 rounded bg-slate-200 hover:bg-slate-300 border border-slate-400 text-slate-900 font-mono text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <HiStop className="w-4 h-4" /> Stop Stream
            </button>
          ) : (
            <>
              <button
                onClick={handleConnectWebcam}
                className="px-3.5 py-1.5 rounded bg-slate-600 hover:bg-slate-700 text-white font-mono text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <HiVideoCamera className="w-4 h-4" /> Connect Webcam
              </button>
              <button
                onClick={() => setShowRtspInput(!showRtspInput)}
                className="px-3.5 py-1.5 rounded bg-slate-200 hover:bg-slate-300 border border-slate-400 text-slate-900 font-mono text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <HiSignal className="w-4 h-4 text-slate-600" /> Connect RTSP
              </button>
            </>
          )}
        </div>
      </div>

      {showRtspInput && !activeStream && (
        <form onSubmit={handleConnectRtsp} className="p-3 rounded bg-black border border-slate-600 flex items-center gap-3">
          <input
            type="text"
            placeholder="Enter RTSP Stream URL (e.g. rtsp://192.168.1.100:554/live)"
            value={rtspInput}
            onChange={(e) => setRtspInput(e.target.value)}
            className="flex-1 bg-black border border-slate-500 text-xs font-mono text-white rounded p-2 focus:outline-none focus:border-slate-200"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded bg-slate-600 hover:bg-slate-500 text-white font-mono font-bold text-xs shadow-xs"
          >
            Start RTSP
          </button>
        </form>
      )}

      <div className="relative rounded bg-black border border-slate-700 overflow-hidden min-h-[420px] flex items-center justify-center">
        {activeStream ? (
          <img 
            src={streamUrl} 
            alt="Live Stream Feed" 
            className="w-full h-full max-h-[550px] object-contain z-10"
          />
        ) : (
          <div className="text-center font-mono text-slate-300 space-y-2 z-10 p-8 max-w-md">
            <div className="w-14 h-14 rounded-full bg-slate-900 border border-slate-600 flex items-center justify-center mx-auto text-slate-200">
              <HiVideoCamera className="w-7 h-7" />
            </div>
            <h3 className="text-xs font-bold text-white">NO ACTIVE CAMERA FEED</h3>
            <p className="text-[11px] text-slate-400 font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] leading-5">
              Select <strong>"Connect Webcam"</strong> for local camera perception testing, or <strong>"Connect RTSP"</strong> to stream remote CCTV highway feeds.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StreamPlayer;
