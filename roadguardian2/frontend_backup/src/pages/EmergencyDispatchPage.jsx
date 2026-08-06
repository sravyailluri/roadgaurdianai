import React from 'react';
import { HiTruck, HiPhone } from 'react-icons/hi2';
import DispatchPanel from '../components/dashboard/DispatchPanel';

const EmergencyDispatchPage = () => {
  return (
    <div className="space-y-5 max-w-6xl mx-auto text-slate-900">
      <div className="border-b border-slate-300 pb-3">
        <h1 className="text-xl font-bold font-sans text-slate-900 flex items-center gap-2">
          EMERGENCY DISPATCH RESPONSE CONTROL CENTER
          <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-300 font-mono font-normal">
            NH-44 DISPATCH
          </span>
        </h1>
        <p className="text-xs text-slate-600 font-sans mt-1">
          Realtime dispatch operations workflow for Police, Ambulance, Hospital Trauma Centers, Highway Patrol, and Tow Truck Recovery Units.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <DispatchPanel />

          <div className="bg-white p-4 rounded border border-slate-300 space-y-3 font-mono text-xs shadow-xs">
            <h3 className="text-xs font-bold text-slate-900 uppercase">OPERATIONAL DISPATCH DIRECTORY</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-800">
              <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-blue-700 font-bold flex items-center gap-1"><HiPhone className="w-3.5 h-3.5"/> Highway Police Control:</span>
                <p className="text-slate-700">Dial +91 112 // Direct Control Line 4</p>
              </div>
              <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-red-700 font-bold flex items-center gap-1"><HiPhone className="w-3.5 h-3.5"/> Ambulance Trauma Dispatch:</span>
                <p className="text-slate-700">Dial +91 108 // Unit 12 Emergency</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dispatch Log Sidebar */}
        <div className="bg-white p-4 rounded border border-slate-300 space-y-3 font-mono text-xs shadow-xs">
          <h3 className="text-xs font-bold text-slate-900 uppercase border-b border-slate-200 pb-2">COMMUNICATIONS DISPATCH LOG</h3>
          <div className="space-y-2.5">
            <div className="p-2.5 rounded bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 font-bold">13:42 UTC</span>
              <p className="text-slate-800 font-sans">Dispatch requested for Incident #INC-8921 on NH-44 KM 214.</p>
            </div>
            <div className="p-2.5 rounded bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 font-bold">13:43 UTC</span>
              <p className="text-slate-800 font-sans">Highway Police Unit 4 ACCEPTED dispatch (ETA 6m).</p>
            </div>
            <div className="p-2.5 rounded bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 font-bold">13:44 UTC</span>
              <p className="text-slate-800 font-sans">Trauma Ambulance 108 EN ROUTE (ETA 8m).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyDispatchPage;
