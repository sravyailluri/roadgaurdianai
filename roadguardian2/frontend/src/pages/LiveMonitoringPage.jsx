import React from 'react';
import StreamPlayer from '../components/live/StreamPlayer';

const LiveMonitoringPage = () => {
  return (
    <div className="space-y-5 max-w-6xl mx-auto text-slate-900 font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif]">
      <div className="border-b border-slate-300 pb-3">
        <h1 className="text-xl font-semibold text-black flex items-center gap-2 tracking-tight">
          REALTIME CCTV MONITORING MATRIX
          <span className="text-xs px-2 py-0.5 rounded bg-slate-200 text-slate-700 border border-slate-300 font-mono font-normal">
            LIVE FEEDS
          </span>
        </h1>
        <p className="text-xs text-slate-600 font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] mt-1 leading-5">
          Connect local webcam feeds or remote highway RTSP camera URLs to run continuous YOLO perception in real time.
        </p>
      </div>

      <StreamPlayer />
    </div>
  );
};

export default LiveMonitoringPage;