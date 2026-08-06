import React from 'react';
import { HiClock } from 'react-icons/hi2';

const RecentActivityTimeline = () => {
  const events = [
    { time: '13:42:10', type: 'Potential Collision', desc: 'Impact telemetry registered on CAM-02 (NH-44 KM 214)', level: 'critical' },
    { time: '13:41:55', type: 'Verification Started', desc: 'MIRE candidate generator initiated cross-modal verification', level: 'warning' },
    { time: '13:38:02', type: 'Stationary Vehicle', desc: 'Vehicle #TRK-14 stationary on shoulder for > 30 frames', level: 'warning' },
    { time: '13:35:18', type: 'Vehicle Entered', desc: 'Heavy transport vehicle #TRK-12 entered sector via CAM-01', level: 'info' },
    { time: '13:28:44', type: 'Camera Online', desc: 'CAM-04 stream re-synchronized (60 FPS)', level: 'success' },
    { time: '13:15:00', type: 'Vehicle Exited', desc: 'Vehicle #TRK-09 exited tracking boundary at KM 223', level: 'info' },
  ];

  const levelColorMap = {
    critical: 'text-red-900 border-red-200 bg-red-50',
    warning: 'text-amber-900 border-amber-200 bg-amber-50',
    info: 'text-blue-900 border-blue-200 bg-blue-50',
    success: 'text-emerald-900 border-emerald-200 bg-emerald-50',
  };

  return (
    <div className="bg-white p-4 rounded border border-slate-300 space-y-3 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
        <div className="flex items-center gap-2">
          <HiClock className="w-5 h-5 text-blue-600" />
          <h2 className="text-sm font-bold font-sans text-slate-900 uppercase tracking-wide">
            OPERATIONAL ACTIVITY LOG & AUDIT TIMELINE
          </h2>
        </div>
        <span className="text-[11px] font-mono text-slate-500 font-bold">EVENT LOG</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 font-mono text-xs">
        {events.map((evt, idx) => (
          <div key={idx} className={`p-2.5 rounded border space-y-1 ${levelColorMap[evt.level]}`}>
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 uppercase text-[10px]">{evt.type}</span>
              <span className="text-[10px] text-slate-500 font-medium">{evt.time}</span>
            </div>
            <p className="text-[11px] text-slate-700 font-sans">{evt.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivityTimeline;
