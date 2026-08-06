import React from 'react';

const ChronologicalTimeline = () => {
  const events = [
    { time: '10:40:00 UTC', phase: 'Vehicle Detected', details: 'White SUV detected on CAM-01 (NH-44 KM 210)', status: 'COMPLETED' },
    { time: '10:40:05 UTC', phase: 'Tracked', details: 'ByteTrack local ID #12 initialized; speed 62 MPH', status: 'COMPLETED' },
    { time: '10:41:30 UTC', phase: 'Cross Camera Match', details: 'Vehicle exited CAM-01; Global ID #GV-8820 assigned', status: 'COMPLETED' },
    { time: '10:41:45 UTC', phase: 'Blind Spot Verification', details: 'Target CAM-02 matched arrival window (4.0 KM segment)', status: 'COMPLETED' },
    { time: '10:42:00 UTC', phase: 'Scene Understanding', details: 'Sudden brake & stationary hazard flagged in Lane 1', status: 'COMPLETED' },
    { time: '10:42:05 UTC', phase: 'Temporal Verification', details: 'Hazard persisted > 30 frames; Verified Incident created', status: 'COMPLETED' },
    { time: '10:42:08 UTC', phase: 'Severity Assessment', details: 'Classified as HIGH SEVERITY (Priority Level 2)', status: 'COMPLETED' },
    { time: '10:42:10 UTC', phase: 'Evidence Generated', details: '15s Pre-Impact & 30s Post-Impact media bundle packaged', status: 'COMPLETED' },
    { time: '10:42:12 UTC', phase: 'Operator Alert', details: 'Desk Operator OP-8492 notified with recommended actions', status: 'COMPLETED' },
    { time: '10:43:00 UTC', phase: 'Decision & Dispatch', details: 'Emergency Patrol Unit 9 & 108 Ambulance authorized', status: 'ACTIVE' },
  ];

  return (
    <div className="bg-white border border-slate-300 rounded p-3 space-y-2">
      <div className="flex justify-between items-center border-b border-slate-200 pb-1">
        <h3 className="font-semibold uppercase text-slate-800 text-xs">Module 6: Chronological Incident Timeline</h3>
        <span className="text-[10px] font-mono text-slate-500">End-to-End Pipeline Telemetry Log</span>
      </div>

      <div className="space-y-1.5 font-mono text-[11px]">
        {events.map((evt, idx) => (
          <div key={idx} className="flex items-start gap-2 p-1.5 rounded bg-slate-50 border border-slate-200 hover:bg-slate-100">
            <span className="text-slate-500 font-bold w-24 shrink-0">{evt.time}</span>
            <span className="px-1.5 py-0.5 bg-slate-200 text-slate-800 rounded text-[9px] font-bold shrink-0 uppercase">{evt.phase}</span>
            <span className="text-slate-900 font-sans text-[11px] truncate flex-1">{evt.details}</span>
            <span className={`text-[9px] font-bold px-1.5 rounded ${evt.status === 'ACTIVE' ? 'bg-red-100 text-red-800' : 'text-emerald-700'}`}>{evt.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChronologicalTimeline;
