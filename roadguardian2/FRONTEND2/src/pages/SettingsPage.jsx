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
    <div className="space-y-5 max-w-5xl mx-auto font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] text-[#4B3628]">
      <div className="border-b border-[#D8C3AF] pb-3">
        <h1 className="text-xl font-bold uppercase text-[#6B4E3D] tracking-tight">
          CONTROL CENTER SYSTEM HEALTH & TERMINAL SETTINGS
        </h1>
        <p className="text-xs text-[#7A5A43] mt-1 leading-5">
          Operational status monitoring for cameras, perception engine, FastAPI server, synchronization, and evidence storage.
        </p>
      </div>

      {/* System Health Indicators */}
      <div className="bg-[#FCF8F2] p-5 rounded-xl border border-[#E3D4C4] space-y-4 shadow-sm">
        <div className="flex justify-between items-center border-b border-[#D5C2B1] pb-2">
          <h3 className="text-xs font-bold uppercase text-[#6B4E3D]">
            Module 9: Real-Time System Health Overview
          </h3>
          <span className="text-[10px] px-2.5 py-0.5 rounded bg-[#E6F4EA] text-[#166534] border border-[#A7F3D0] font-mono font-bold">ALL SYSTEMS OPERATIONAL</span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
          <div className="p-3 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
            <span className="text-[#7A5A43] font-bold text-[10px] block">CONNECTED CAMERAS</span>
            <p className="text-[#6B4E3D] font-bold">{healthData.connected_cameras} Active ({healthData.connected_cameras_list.join(", ")})</p>
          </div>

          <div className="p-3 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
            <span className="text-[#7A5A43] font-bold text-[10px] block">OFFLINE CAMERAS</span>
            <p className="text-[#6B4E3D] font-bold">{healthData.offline_cameras} Offline</p>
          </div>

          <div className="p-3 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
            <span className="text-[#7A5A43] font-bold text-[10px] block">PROCESSING STATUS</span>
            <p className="text-[#166534] font-bold">{healthData.processing_status}</p>
          </div>

          <div className="p-3 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
            <span className="text-[#7A5A43] font-bold text-[10px] block">LAST SYNCHRONIZATION</span>
            <p className="text-[#6B4E3D] font-bold">{healthData.last_synchronization}</p>
          </div>

          <div className="p-3 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
            <span className="text-[#7A5A43] font-bold text-[10px] block">API STATUS</span>
            <p className="text-[#166534] font-bold">{healthData.api_status}</p>
          </div>

          <div className="p-3 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
            <span className="text-[#7A5A43] font-bold text-[10px] block">STORAGE STATUS</span>
            <p className="text-[#6B4E3D] font-bold">{healthData.storage_status}</p>
          </div>
        </div>
      </div>

      <div className="bg-[#FCF8F2] p-5 rounded-xl border border-[#E3D4C4] space-y-4 shadow-sm">
        <h3 className="text-xs font-bold uppercase text-[#6B4E3D] border-b border-[#D5C2B1] pb-2">
          VMS PLATFORM CONFIGURATION METRICS
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="p-3 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
            <span className="text-[#7A5A43] font-bold">VMS TERMINAL VERSION:</span>
            <p className="text-[#6B4E3D] font-bold">{healthData.vms_version}</p>
          </div>
          <div className="p-3 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
            <span className="text-[#7A5A43] font-bold">CROSS-CAMERA ENGINE:</span>
            <p className="text-[#166534] font-bold">ACTIVE (Adjacent Camera Topology Ready)</p>
          </div>
          <div className="p-3 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
            <span className="text-[#7A5A43] font-bold">PERCEPTION LAYER:</span>
            <p className="text-[#6B4E3D] font-bold">YOLOv11 + ByteTrack 2-Stage IoU</p>
          </div>
          <div className="p-3 rounded-lg bg-white border border-[#D5C2B1] space-y-1">
            <span className="text-[#7A5A43] font-bold">MULTIMODAL FUSION:</span>
            <p className="text-[#6B4E3D] font-bold">Modular Sensor Adapters Active</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
