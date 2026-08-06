import React from 'react';
import StreamPlayer from '../components/live/StreamPlayer';

const LiveMonitoringPage = () => {
  return (
    <div className="space-y-5 max-w-6xl mx-auto text-[#4B3628] font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif]">
      <div className="border-b border-[#D8C3AF] pb-3">
        <h1 className="text-xl font-bold uppercase text-[#6B4E3D] flex items-center gap-2 tracking-tight">
          REALTIME CCTV MONITORING MATRIX
          <span className="text-xs px-2.5 py-0.5 rounded bg-[#8A634C] text-white font-mono font-normal">
            LIVE FEEDS
          </span>
        </h1>
        <p className="text-xs text-[#7A5A43] font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] mt-1 leading-5">
          Connect local webcam feeds or remote highway RTSP camera URLs to run continuous YOLO perception in real time.
        </p>
      </div>

      <StreamPlayer />
    </div>
  );
};

export default LiveMonitoringPage;