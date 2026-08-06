import React, { useState } from 'react';
import { HiTruck, HiPhone, HiDevicePhoneMobile } from 'react-icons/hi2';
import DispatchPanel from '../components/dashboard/DispatchPanel';

const EmergencyDispatchPage = () => {
  const [smsLog, setSmsLog] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const handleBroadcastSMS = async () => {
    setIsSending(true);
    try {
      const payload = {
        incident_id: 'INC-COL-8921',
        incident_type: 'Severe Vehicle Collision',
        category: 'Collision',
        severity: 'CRITICAL',
        location: 'NH-44 KM 214',
        camera_id: 'CAM-02',
        vehicles_count: 4,
        cars_count: 3,
        trucks_count: 1,
        buses_count: 0
      };
      const res = await fetch('/api/dispatch/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setSmsLog(data);
    } catch (err) {
      console.error('Broadcast SMS error:', err);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-5 max-w-6xl mx-auto text-slate-900 font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-300 pb-3">
        <div>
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

        <button
          onClick={handleBroadcastSMS}
          disabled={isSending}
          className="px-4 py-2 rounded bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer shadow-xs disabled:opacity-50"
        >
          <HiDevicePhoneMobile className="w-4 h-4" />
          {isSending ? "Dispatching Twilio Broadcast..." : "📱 Dispatch Twilio SMS to All Emergency Stations"}
        </button>
      </div>

      {smsLog && (
        <div className="bg-purple-900 text-purple-100 p-4 rounded border border-purple-700 font-mono text-xs space-y-2 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between font-bold border-b border-purple-800 pb-1.5 gap-2">
            <span>📱 REAL-TIME TWILIO DISPATCH BROADCAST CONFIRMED</span>
            <span className="text-emerald-400">STATUS: {smsLog.status}</span>
          </div>
          <p className="text-[11px] text-purple-200">
            Target Emergency Station: <strong>{smsLog.target_station}</strong> ({smsLog.recipient})
          </p>
          <pre className="bg-slate-950 p-3 rounded text-[10px] text-emerald-300 whitespace-pre-wrap border border-slate-800">
            {smsLog.sms_content}
          </pre>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <DispatchPanel />

          <div className="bg-white p-4 rounded border border-slate-300 space-y-3 font-mono text-xs shadow-xs">
            <h3 className="text-xs font-bold text-slate-900 uppercase">OPERATIONAL DISPATCH DIRECTORY</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-800">
              <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-blue-700 font-bold flex items-center gap-1"><HiPhone className="w-3.5 h-3.5"/> Highway Police Control:</span>
                <p className="text-slate-700">Phone: 94900***** // Line 4</p>
              </div>
              <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-red-700 font-bold flex items-center gap-1"><HiPhone className="w-3.5 h-3.5"/> Fire & Trauma Dispatch:</span>
                <p className="text-slate-700">Phone: 95381***** / 94700*****</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dispatch Log Sidebar */}
        <div className="bg-white p-4 rounded border border-slate-300 space-y-3 font-mono text-xs shadow-xs">
          <h3 className="text-xs font-bold text-slate-900 uppercase border-b border-slate-200 pb-2">COMMUNICATIONS DISPATCH LOG</h3>
          <div className="space-y-2.5">
            <div className="p-2.5 rounded bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 font-bold">10:42 UTC</span>
              <p className="text-slate-800 font-sans">Dispatch requested for Incident #INC-COL-8921 on NH-44 KM 214.</p>
            </div>
            <div className="p-2.5 rounded bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 font-bold">10:43 UTC</span>
              <p className="text-slate-800 font-sans">Highway Police Unit 4 ACCEPTED dispatch (ETA 6m).</p>
            </div>
            <div className="p-2.5 rounded bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 font-bold">10:44 UTC</span>
              <p className="text-slate-800 font-sans">108 Trauma Care Ambulance EN ROUTE (ETA 8m).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyDispatchPage;
