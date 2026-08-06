import React from 'react';

const OperationsSummaryCards = () => {
  const metrics = [
    { label: 'OPEN INCIDENTS', value: '2 Active', sub: 'CAM-02 (HIGH) • CAM-01 (MED)', border: 'border-l-4 border-l-red-600', text: 'text-red-700' },
    { label: 'CLOSED INCIDENTS', value: '18 Resolved', sub: 'Archived in Audit Log', border: 'border-l-4 border-l-emerald-600', text: 'text-emerald-800' },
    { label: 'OFFLINE CAMERAS', value: '0 Offline', sub: '3/3 Corridor Cameras Active', border: 'border-l-4 border-l-blue-600', text: 'text-blue-800' },
    { label: 'AVG VERIFICATION TIME', value: '4.2 Seconds', sub: 'Temporal Verification Window', border: 'border-l-4 border-l-amber-600', text: 'text-amber-900' },
    { label: 'AVG RESPONSE TIME', value: '6.5 Minutes', sub: 'Dispatch Authorization to Unit Arrival', border: 'border-l-4 border-l-slate-600', text: 'text-slate-900' },
  ];

  return (
    <div className="bg-white border border-slate-300 rounded p-3 space-y-2">
      <div className="flex justify-between items-center border-b border-slate-200 pb-1">
        <h3 className="font-semibold uppercase text-slate-800 text-xs font-sans">Module 8: Operational Summary Metrics (NH-44 Corridor)</h3>
        <span className="text-[10px] font-mono text-slate-500">Live High-Level Operations Overview</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 font-mono text-xs">
        {metrics.map((m, idx) => (
          <div key={idx} className={`p-2.5 rounded bg-slate-50 border border-slate-200 ${m.border} space-y-0.5`}>
            <span className="text-[9px] text-slate-500 font-bold block uppercase font-sans">{m.label}</span>
            <strong className={`block text-sm ${m.text}`}>{m.value}</strong>
            <span className="text-[9px] text-slate-500 block truncate">{m.sub}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OperationsSummaryCards;
