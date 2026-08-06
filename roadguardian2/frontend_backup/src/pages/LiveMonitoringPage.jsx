import React from 'react';
import StreamPlayer from '../components/live/StreamPlayer';

const LiveMonitoringPage = () => {
  return (
    <div className="space-y-5 max-w-6xl mx-auto text-slate-900">
      <div className="border-b border-slate-300 pb-3">
        <h1 className="text-xl font-bold font-sans text-slate-900 flex items-center gap-2">
          REALTIME CCTV MONITORING MATRIX
          <span className="text-xs px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 font-mono font-normal">
            LIVE FEEDS
          </span>
        </h1>
        <p className="text-xs text-slate-600 font-sans mt-1">
          Connect local webcam feeds or remote highway RTSP camera URLs to run continuous YOLO perception in real time.
        </p>
      </div>

      <StreamPlayer />
    </div>
  );
};

export default LiveMonitoringPage;
