import React from 'react';
import { HiTruck, HiPhone } from 'react-icons/hi2';
import DispatchPanel from '../components/dashboard/DispatchPanel';

const EmergencyDispatchPage = () => {
  return (
    <div className="space-y-5 max-w-6xl mx-auto font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] text-[#4B3628]">
      <div className="border-b border-[#D8C3AF] pb-3">
        <h1 className="text-xl font-bold uppercase text-[#6B4E3D] flex items-center gap-2">
          EMERGENCY DISPATCH RESPONSE CONTROL CENTER
          <span className="text-xs px-2.5 py-0.5 rounded bg-[#8A634C] text-white font-mono font-normal">
            NH-44 DISPATCH
          </span>
        </h1>
        <p className="text-xs text-[#7A5A43] font-sans mt-1">
          Realtime dispatch operations workflow for Police, Ambulance, Hospital Trauma Centers, Highway Patrol, and Tow Truck Recovery Units.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <DispatchPanel />

          <div className="bg-[#FCF8F2] p-4 rounded-xl border border-[#E3D4C4] space-y-3 font-mono text-xs shadow-sm">
            <h3 className="text-xs font-bold text-[#6B4E3D] uppercase">OPERATIONAL DISPATCH DIRECTORY</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[#4B3628]">
              <div className="p-3 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
                <span className="text-[#6B4E3D] font-bold flex items-center gap-1"><HiPhone className="w-3.5 h-3.5"/> Highway Police Control:</span>
                <p className="text-[#7A5A43]">Dial +91 112 // Direct Control Line 4</p>
              </div>
              <div className="p-3 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
                <span className="text-[#9B1C1C] font-bold flex items-center gap-1"><HiPhone className="w-3.5 h-3.5"/> Ambulance Trauma Dispatch:</span>
                <p className="text-[#7A5A43]">Dial +91 108 // Unit 12 Emergency</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dispatch Log Sidebar */}
        <div className="bg-[#FCF8F2] p-4 rounded-xl border border-[#E3D4C4] space-y-3 font-mono text-xs shadow-sm">
          <h3 className="text-xs font-bold text-[#6B4E3D] uppercase border-b border-[#D5C2B1] pb-2">COMMUNICATIONS DISPATCH LOG</h3>
          <div className="space-y-2.5">
            <div className="p-2.5 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
              <span className="text-[10px] text-[#7A5A43] font-bold">13:42 UTC</span>
              <p className="text-[#4B3628] font-sans">Dispatch requested for Incident #INC-8921 on NH-44 KM 214.</p>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
              <span className="text-[10px] text-[#7A5A43] font-bold">13:43 UTC</span>
              <p className="text-[#4B3628] font-sans">Highway Police Unit 4 ACCEPTED dispatch (ETA 6m).</p>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
              <span className="text-[10px] text-[#7A5A43] font-bold">13:44 UTC</span>
              <p className="text-[#4B3628] font-sans">Trauma Ambulance 108 EN ROUTE (ETA 8m).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyDispatchPage;
