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
    <div className="space-y-5 max-w-6xl mx-auto text-[#4B3628] font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D8C3AF] pb-3">
        <div>
          <h1 className="text-xl font-bold uppercase tracking-tight text-[#6B4E3D]">
            CAMERA MANAGEMENT & HEALTH MONITORING TERMINAL
          </h1>
          <p className="mt-1 text-xs text-[#7A5A43] leading-5">
            Module 2 & Module 3: Real-time CCTV camera status, edge device
            telemetry, and frame heartbeat monitoring across National Highways.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-lg border border-[#A7F3D0] bg-[#E6F4EA] text-[#166534] font-bold">
            3 ONLINE
          </span>
          <span className="px-3 py-1 rounded-lg border border-[#FDE68A] bg-[#FEF3C7] text-[#92400E] font-bold">
            1 MAINTENANCE
          </span>
          <span className="px-3 py-1 rounded-lg border border-[#D5C2B1] bg-[#EFE3D3] text-[#7A5A43] font-bold">
            0 OFFLINE
          </span>
        </div>
      </div>

      {/* Module 4 Edge Description Box */}
      <div className="bg-[#6B4E3D] text-[#FFF8F1] border border-[#5A3E2E] rounded-xl p-4 shadow-sm">
        <div className="flex justify-between items-center border-b border-[#8A634C] pb-2">
          <span className="uppercase tracking-wider text-xs font-bold text-white font-sans">
            Module 4: Distributed Edge Processing Architecture
          </span>
          <span className="text-[11px] text-[#E9DCCF] font-mono">
            YOLOv11 & ByteTrack Edge Nodes
          </span>
        </div>
        <p className="mt-2.5 text-xs leading-5 text-[#F6EEE2] font-sans">
          YOLO Detection and ByteTrack multi-object tracking execute locally on
          Edge AI nodes (Jetson / Edge Devices). Only verified candidates,
          telemetry metadata and keyframe evidence packages are transmitted to
          the central FastAPI control server.
        </p>
      </div>

      {/* Camera Table */}
      <div className="bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl p-4 shadow-sm space-y-3">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-[#EFE3D3] text-[#6B4E3D] uppercase text-[10px] font-bold border-b border-[#D5C2B1]">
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

            <tbody className="divide-y divide-[#E3D4C4] text-[#4B3628]">
              {cameras.map((cam) => (
                <tr
                  key={cam.camera_id}
                  className="hover:bg-[#F3E6D7] transition-colors duration-150"
                >
                  {/* Camera ID */}
                  <td className="px-3 py-3 font-bold text-[#6B4E3D]">
                    {cam.camera_id}
                  </td>

                  {/* Highway */}
                  <td className="px-3 py-3 font-semibold text-[#8A634C]">
                    {cam.highway_code}
                  </td>

                  {/* Location */}
                  <td className="px-3 py-3 font-sans text-[#4B3628]">
                    {cam.location_marker}
                  </td>

                  {/* Edge Node IP */}
                  <td className="px-3 py-3 text-[#7A5A43] font-mono">
                    {cam.edge_node_ip}
                  </td>

                  {/* Stream Status */}
                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-bold border ${
                        cam.status === "ONLINE"
                          ? "bg-[#E6F4EA] text-[#166534] border-[#A7F3D0]"
                          : cam.status === "MAINTENANCE"
                          ? "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]"
                          : "bg-[#EFE3D3] text-[#7A5A43] border-[#D5C2B1]"
                      }`}
                    >
                      ● {cam.status}
                    </span>
                  </td>

                  {/* Edge Telemetry */}
                  <td className="px-3 py-3 text-[#7A5A43] font-mono">
                    {cam.fps > 0
                      ? `${cam.fps} FPS (${cam.latency_ms}ms)`
                      : "Stream Paused"}
                  </td>

                  {/* Last Heartbeat */}
                  <td className="px-3 py-3 text-[#7A5A43] font-mono">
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