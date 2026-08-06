import React from 'react';

const VehicleJourneyTracker = () => {
  const steps = [
    { label: 'Camera A (CAM-01)', sub: 'Detected (ByteTrack #12)', status: 'EXITED', color: 'bg-slate-200 border-slate-300 text-slate-700' },
    { label: 'Blind Spot Segment', sub: 'In Transit (4.0 KM)', status: 'MONITORED', color: 'bg-amber-100 border-amber-300 text-amber-900' },
    { label: 'Camera B (CAM-02)', sub: 'Matched (Global #GV-8820)', status: 'ARRIVED', color: 'bg-blue-100 border-blue-300 text-blue-900' },
    { label: 'Sudden Hazard', sub: 'Stationary in Lane 1', status: 'CANDIDATE', color: 'bg-amber-200 border-amber-400 text-amber-950' },
    { label: 'Incident Verified', sub: 'Temporally Confirmed (45f)', status: 'VERIFIED', color: 'bg-red-600 border-red-700 text-white font-bold' },
  ];

  return (
    <div className="bg-white border border-slate-300 rounded p-3 space-y-2">
      <div className="flex justify-between items-center border-b border-slate-200 pb-1">
        <h3 className="font-semibold uppercase text-slate-800 text-xs">Module 3: Vehicle Journey Flow (VOI #GV-8820)</h3>
        <span className="text-[10px] font-mono text-slate-500">Cross-Camera Track Continuity</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 font-mono text-[11px]">
        {steps.map((st, idx) => (
          <div key={idx} className={`p-2 rounded border ${st.color} space-y-0.5 flex flex-col justify-between`}>
            <div>
              <span className="text-[9px] uppercase opacity-75 block font-sans font-bold">Step {idx + 1}</span>
              <strong className="block text-xs leading-tight">{st.label}</strong>
              <span className="text-[10px] block opacity-90">{st.sub}</span>
            </div>
            <div className="mt-2 pt-1 border-t border-current/20 flex justify-between items-center text-[9px] font-bold">
              <span>{st.status}</span>
              {idx < steps.length - 1 && <span>→</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VehicleJourneyTracker;
