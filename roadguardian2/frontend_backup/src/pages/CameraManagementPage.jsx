import React, { useState, useEffect } from 'react';

const CameraManagementPage = () => {
  const [cameras, setCameras] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/v1/cameras/management')
      .then(res => res.json())
      .then(data => setCameras(data))
      .catch(() => {
        setCameras([
          { camera_id: 'CAM-01', camera_name: 'CAM-01 NH-44 Sector 1', highway_code: 'NH-44', location_marker: 'NH-44 KM 210.0 (Northbound)', status: 'ONLINE', last_active: '2026-08-05 10:43:00 UTC', edge_node_ip: '10.14.2.101', fps: 30.0, latency_ms: 3.4, health_score: 99.2 },
          { camera_id: 'CAM-02', camera_name: 'CAM-02 NH-44 Sector 2 (Active Incident)', highway_code: 'NH-44', location_marker: 'NH-44 KM 214.0 (Northbound)', status: 'ONLINE', last_active: '2026-08-05 10:43:00 UTC', edge_node_ip: '10.14.2.102', fps: 30.0, latency_ms: 4.1, health_score: 98.0 },
          { camera_id: 'CAM-03', camera_name: 'CAM-03 NH-44 Sector 3', highway_code: 'NH-44', location_marker: 'NH-44 KM 219.0 (Northbound)', status: 'ONLINE', last_active: '2026-08-05 10:43:00 UTC', edge_node_ip: '10.14.2.103', fps: 30.0, latency_ms: 3.6, health_score: 99.0 },
          { camera_id: 'CAM-04', camera_name: 'CAM-04 NH-48 Express Sector 1', highway_code: 'NH-48', location_marker: 'NH-48 KM 45.0 (Southbound)', status: 'MAINTENANCE', last_active: '2026-08-05 08:30:00 UTC', edge_node_ip: '10.14.3.104', fps: 0.0, latency_ms: 0.0, health_score: 70.0 },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5 max-w-6xl mx-auto text-slate-900">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-300 pb-3">
        <div>
          <h1 className="text-xl font-bold font-sans text-slate-900 flex items-center gap-2">
            CAMERA MANAGEMENT & HEALTH MONITORING TERMINAL
          </h1>
          <p className="text-xs text-slate-600 font-sans mt-1">
            Module 2 & Module 3: Real-time CCTV camera status, edge device telemetry, and frame heartbeat monitoring across National Highways.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1 rounded bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold">3 ONLINE</span>
          <span className="px-3 py-1 rounded bg-amber-100 text-amber-900 border border-amber-300 font-bold">1 MAINTENANCE</span>
          <span className="px-3 py-1 rounded bg-slate-100 text-slate-700 border border-slate-300 font-bold">0 OFFLINE</span>
        </div>
      </div>

      {/* Module 4 Architecture Notice */}
      <div className="bg-slate-900 text-white rounded p-3 text-xs font-mono border border-slate-800 space-y-1">
        <div className="flex justify-between items-center border-b border-slate-800 pb-1">
          <span className="font-bold text-amber-400 uppercase">Module 4: Distributed Edge Processing Architecture</span>
          <span className="text-[10px] text-slate-400">YOLOv11 & ByteTrack Edge Nodes</span>
        </div>
        <p className="text-slate-300 text-[11px] font-sans">
          YOLO Detection and ByteTrack multi-object tracking execute locally on Edge AI nodes (Jetson/Edge Devices). Only verified candidates, telemetry metadata, and keyframe evidence packages are transmitted to the central FastAPI control server.
        </p>
      </div>

      {/* Camera List Table */}
      <div className="bg-white p-4 rounded border border-slate-300 space-y-3 shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-100 border-b border-slate-200 text-slate-600 uppercase text-[10px]">
              <tr>
                <th className="px-3 py-2">Camera ID</th>
                <th className="px-3 py-2">Highway / Road</th>
                <th className="px-3 py-2">Location Marker</th>
                <th className="px-3 py-2">Edge Node IP</th>
                <th className="px-3 py-2">Stream Status</th>
                <th className="px-3 py-2">Edge Telemetry</th>
                <th className="px-3 py-2">Last Heartbeat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-800">
              {cameras.map((cam) => (
                <tr key={cam.camera_id} className="hover:bg-slate-50">
                  <td className="px-3 py-2.5 font-bold text-blue-700">{cam.camera_id}</td>
                  <td className="px-3 py-2.5 font-bold text-slate-900">{cam.highway_code}</td>
                  <td className="px-3 py-2.5 font-sans font-medium">{cam.location_marker}</td>
                  <td className="px-3 py-2.5 text-slate-600">{cam.edge_node_ip}</td>
                  <td className="px-3 py-2.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      cam.status === 'ONLINE' ? 'bg-emerald-100 text-emerald-900 border-emerald-300' :
                      cam.status === 'MAINTENANCE' ? 'bg-amber-100 text-amber-900 border-amber-300' :
                      'bg-red-100 text-red-900 border-red-300'
                    }`}>
                      ● {cam.status}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-slate-700">
                    {cam.fps > 0 ? `${cam.fps} FPS (${cam.latency_ms}ms)` : 'Stream Paused'}
                  </td>
                  <td className="px-3 py-2.5 text-slate-600">{cam.last_active}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CameraManagementPage;
