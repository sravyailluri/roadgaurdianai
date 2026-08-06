import React, { useState, useEffect } from "react";

const CameraManagementPage = () => {
  const [cameras, setCameras] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/api/v1/cameras/management")
      .then((res) => res.json())
      .then((data) => setCameras(data))
      .catch(() => {
        setCameras([
          {
            camera_id: "CAM-01",
            camera_name: "CAM-01 NH-44 Sector 1",
            highway_code: "NH-44",
            location_marker: "NH-44 KM 210.0 (Northbound)",
            status: "ONLINE",
            last_active: "2026-08-05 10:43:00 UTC",
            edge_node_ip: "10.14.2.101",
            fps: 30.0,
            latency_ms: 3.4,
            health_score: 99.2,
          },
          {
            camera_id: "CAM-02",
            camera_name: "CAM-02 NH-44 Sector 2 (Active Incident)",
            highway_code: "NH-44",
            location_marker: "NH-44 KM 214.0 (Northbound)",
            status: "ONLINE",
            last_active: "2026-08-05 10:43:00 UTC",
            edge_node_ip: "10.14.2.102",
            fps: 30.0,
            latency_ms: 4.1,
            health_score: 98.0,
          },
          {
            camera_id: "CAM-03",
            camera_name: "CAM-03 NH-44 Sector 3",
            highway_code: "NH-44",
            location_marker: "NH-44 KM 219.0 (Northbound)",
            status: "ONLINE",
            last_active: "2026-08-05 10:43:00 UTC",
            edge_node_ip: "10.14.2.103",
            fps: 30.0,
            latency_ms: 3.6,
            health_score: 99.0,
          },
          {
            camera_id: "CAM-04",
            camera_name: "CAM-04 NH-48 Express Sector 1",
            highway_code: "NH-48",
            location_marker: "NH-48 KM 45.0 (Southbound)",
            status: "MAINTENANCE",
            last_active: "2026-08-05 08:30:00 UTC",
            edge_node_ip: "10.14.3.104",
            fps: 0.0,
            latency_ms: 0.0,
            health_score: 70.0,
          },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5 max-w-6xl mx-auto bg-white text-black font-['IBM_Plex_Sans',Arial,sans-serif]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-300 pb-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-black font-['IBM_Plex_Sans',Arial,sans-serif]">
            CAMERA MANAGEMENT & HEALTH MONITORING TERMINAL
          </h1>
          <p className="mt-1 text-sm text-gray-600 leading-6 font-['IBM_Plex_Sans',Arial,sans-serif]">
            Module 2 & Module 3: Real-time CCTV camera status, edge device
            telemetry, and frame heartbeat monitoring across National Highways.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-['IBM_Plex_Mono',monospace]">
          <span className="px-3 py-1 rounded border border-green-300 bg-green-100 text-green-800 font-semibold">
            3 ONLINE
          </span>
          <span className="px-3 py-1 rounded border border-yellow-300 bg-yellow-100 text-yellow-800 font-semibold">
            1 MAINTENANCE
          </span>
          <span className="px-3 py-1 rounded border border-gray-300 bg-gray-200 text-black font-semibold">
            0 OFFLINE
          </span>
        </div>
      </div>

      {/* Module 4 */}
      <div className="bg-black border border-gray-700 rounded p-4">
        <div className="flex justify-between items-center border-b border-gray-700 pb-2">
          <span className="uppercase tracking-wider text-sm font-bold text-white font-['IBM_Plex_Sans',Arial,sans-serif]">
            Module 4: Distributed Edge Processing Architecture
          </span>
          <span className="text-[11px] text-gray-300 font-['IBM_Plex_Mono',monospace]">
            YOLOv11 & ByteTrack Edge Nodes
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-gray-200 font-['IBM_Plex_Sans',Arial,sans-serif]">
          YOLO Detection and ByteTrack multi-object tracking execute locally on
          Edge AI nodes (Jetson / Edge Devices). Only verified candidates,
          telemetry metadata and keyframe evidence packages are transmitted to
          the central FastAPI control server.
        </p>
      </div>

      {/* Camera Table */}
      <div className="bg-white border border-gray-300 rounded p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-['IBM_Plex_Mono',monospace]">
            <thead className="bg-black text-white uppercase text-[11px]">
              <tr>
                <th className="px-3 py-3">Camera ID</th>
                <th className="px-3 py-3">Highway / Road</th>
                <th className="px-3 py-3">Location Marker</th>
                <th className="px-3 py-3">Edge Node IP</th>
                <th className="px-3 py-3">Stream Status</th>
                <th className="px-3 py-3">Edge Telemetry</th>
                <th className="px-3 py-3">Last Heartbeat</th>
              </tr>
            </thead>

            {/* FIX: Properly wrap the mapped rows inside the tbody */}
            <tbody className="divide-y divide-gray-200">
              {cameras.map((cam) => (
                <tr
                  key={cam.camera_id}
                  className="hover:bg-gray-100 transition-colors duration-150"
                >
                  {/* Camera ID */}
                  <td className="px-3 py-3 font-semibold text-black">
                    {cam.camera_id}
                  </td>

                  {/* Highway */}
                  <td className="px-3 py-3 font-semibold text-black">
                    {cam.highway_code}
                  </td>

                  {/* Location */}
                  <td className="px-3 py-3 font-['IBM_Plex_Sans',Arial,sans-serif] text-gray-700">
                    {cam.location_marker}
                  </td>

                  {/* Edge Node IP */}
                  <td className="px-3 py-3 text-gray-600 font-['IBM_Plex_Mono',monospace]">
                    {cam.edge_node_ip}
                  </td>

                  {/* Stream Status */}
                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-bold border ${
                        cam.status === "ONLINE"
                          ? "bg-green-100 text-green-800 border-green-300" // Changed to Green
                          : cam.status === "MAINTENANCE"
                          ? "bg-yellow-100 text-yellow-800 border-yellow-300" // Changed to Yellow
                          : "bg-gray-200 text-black border-gray-300"
                      }`}
                    >
                      ● {cam.status}
                    </span>
                  </td>

                  {/* Edge Telemetry */}
                  <td className="px-3 py-3 text-gray-600 font-['IBM_Plex_Mono',monospace]">
                    {cam.fps > 0
                      ? `${cam.fps} FPS (${cam.latency_ms}ms)`
                      : "Stream Paused"}
                  </td>

                  {/* Last Heartbeat */}
                  <td className="px-3 py-3 text-gray-600 font-['IBM_Plex_Mono',monospace]">
                    {cam.last_active}
                  </td>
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