import React from 'react';

const EmergencyResourcePanel = () => {
  const resources = [
    { type: 'Nearest Ambulance', unit: '108 Trauma Care Unit 12', eta: '6 mins', status: 'AVAILABLE', location: 'KM 218 Station', badge: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
    { type: 'Nearest Police Unit', unit: 'NH Highway Patrol Control Unit 4', eta: '4 mins', status: 'EN ROUTE', location: 'KM 212 Sector', badge: 'bg-blue-100 text-blue-900 border-blue-300' },
    { type: 'Nearest Tow Truck', unit: 'Heavy Crane & Recovery Vehicle 3', eta: '12 mins', status: 'ON STANDBY', location: 'KM 205 Depot', badge: 'bg-amber-100 text-amber-900 border-amber-300' },
  ];

  return (
    <div className="bg-white border border-slate-300 rounded p-3 space-y-2">
      <div className="flex justify-between items-center border-b border-slate-200 pb-1">
        <h3 className="font-semibold uppercase text-slate-800 text-xs">Module 5: Emergency Resource Availability</h3>
        <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700 border border-slate-300 font-mono">SIMULATED DEMO RESOURCES</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        {resources.map((res, idx) => (
          <div key={idx} className="p-2.5 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[10px] text-slate-500 font-bold block uppercase font-sans">{res.type}</span>
            <strong className="block text-slate-900 font-sans text-xs">{res.unit}</strong>
            <div className="flex justify-between items-center text-[10px] pt-1 border-t border-slate-200">
              <span className="text-slate-600 font-bold">ETA: <span className="text-slate-900">{res.eta}</span></span>
              <span className={`px-1.5 py-0.5 rounded border text-[9px] font-bold ${res.badge}`}>{res.status}</span>
            </div>
            <span className="text-[9px] text-slate-400 block mt-0.5">Stationed: {res.location}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmergencyResourcePanel;
