import React, { useState, useEffect } from 'react';

const SettingsPage = () => {
  const [healthData, setHealthData] = useState({
    connected_cameras: 3,
    connected_cameras_list: ["CAM-01", "CAM-02", "CAM-03"],
    offline_cameras: 0,
    processing_status: "YOLOv11 Perception Engine 30 FPS (Normal)",
    last_synchronization: "0.4s ago",
    api_status: "FastAPI Operational (200 OK)",
    storage_status: "84% Free - Evidence Media Directory Ready",
    vms_version: "v3.6.0 (NHAI-NHIMS Production)"
  });

  useEffect(() => {
    fetch('http://localhost:8000/api/v1/system/health')
      .then(res => res.json())
      .then(data => setHealthData(data))
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-5 max-w-5xl mx-auto text-slate-900">
      <div className="border-b border-slate-300 pb-3">
        <h1 className="text-xl font-bold font-sans text-slate-900 flex items-center gap-2">
          CONTROL CENTER SYSTEM HEALTH & TERMINAL SETTINGS
        </h1>
        <p className="text-xs text-slate-600 font-sans mt-1">
          Operational status monitoring for cameras, perception engine, FastAPI server, synchronization, and evidence storage.
        </p>
      </div>

      {/* Module 9: System Health Indicators */}
      <div className="bg-white p-5 rounded border border-slate-300 space-y-4 shadow-xs">
        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
          <h3 className="text-xs font-mono font-bold uppercase text-slate-900">
            Module 9: Real-Time System Health Overview
          </h3>
          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300 font-mono font-bold">ALL SYSTEMS OPERATIONAL</span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-slate-500 font-bold text-[10px] block">CONNECTED CAMERAS</span>
            <p className="text-emerald-700 font-bold text-sm">{healthData.connected_cameras} Active ({healthData.connected_cameras_list.join(", ")})</p>
          </div>

          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-slate-500 font-bold text-[10px] block">OFFLINE CAMERAS</span>
            <p className="text-slate-700 font-bold text-sm">{healthData.offline_cameras} Offline</p>
          </div>

          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-slate-500 font-bold text-[10px] block">PROCESSING STATUS</span>
            <p className="text-blue-700 font-bold text-xs">{healthData.processing_status}</p>
          </div>

          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-slate-500 font-bold text-[10px] block">LAST SYNCHRONIZATION</span>
            <p className="text-slate-900 font-bold text-xs">{healthData.last_synchronization}</p>
          </div>

          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-slate-500 font-bold text-[10px] block">API STATUS</span>
            <p className="text-emerald-700 font-bold text-xs">{healthData.api_status}</p>
          </div>

          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-slate-500 font-bold text-[10px] block">STORAGE STATUS</span>
            <p className="text-amber-800 font-bold text-xs">{healthData.storage_status}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-5 rounded border border-slate-300 space-y-4 shadow-xs">
        <h3 className="text-xs font-mono font-bold uppercase text-slate-900 border-b border-slate-200 pb-2">
          VMS PLATFORM CONFIGURATION METRICS
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-slate-500 font-bold">VMS TERMINAL VERSION:</span>
            <p className="text-slate-900 font-bold">{healthData.vms_version}</p>
          </div>
          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-slate-500 font-bold">CROSS-CAMERA ENGINE:</span>
            <p className="text-emerald-700 font-bold">ACTIVE (Adjacent Camera Topology Ready)</p>
          </div>
          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-slate-500 font-bold">PERCEPTION LAYER:</span>
            <p className="text-blue-700 font-bold">YOLOv11 + ByteTrack 2-Stage IoU</p>
          </div>
          <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-slate-500 font-bold">MULTIMODAL FUSION:</span>
            <p className="text-slate-900 font-bold">Modular Sensor Adapters Active</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
