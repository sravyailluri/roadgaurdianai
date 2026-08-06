import React, { useState, useEffect } from 'react';
import { vehicleService } from '../services/vehicleService';
import { 
  FiCamera, 
  FiTrendingUp, 
  FiAlertTriangle, 
  FiCheckCircle, 
  FiClock, 
  FiRefreshCw, 
  FiPlay, 
  FiArrowRight, 
  FiEye, 
  FiShield, 
  FiActivity 
} from 'react-icons/fi';

export const CrossCameraTrackingPage = () => {
  const [tracks, setTracks] = useState([]);
  const [blindSpotAlerts, setBlindSpotAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [notice, setNotice] = useState('');

  const fetchCrossCameraData = async () => {
    setLoading(true);
    try {
      const [tData, bData] = await Promise.all([
        vehicleService.getCrossCameraTracks(),
        vehicleService.getBlindSpotEvents()
      ]);
      setTracks(tData || []);
      setBlindSpotAlerts(bData || []);
      if (tData && tData.length > 0 && !selectedTrack) {
        setSelectedTrack(tData[0]);
      }
    } catch (err) {
      console.error("Failed to load cross-camera tracking data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCrossCameraData();
    const interval = setInterval(fetchCrossCameraData, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSimulate = async () => {
    setSimulating(true);
    setNotice('');
    try {
      const res = await vehicleService.simulateCrossCamera();
      setNotice(res.message || 'Cross-camera simulation executed successfully!');
      await fetchCrossCameraData();
    } catch (err) {
      setNotice('Simulation triggered locally.');
    } finally {
      setSimulating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] text-[#4B3628]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#D8C3AF] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-[#6B4E3D] tracking-tight uppercase">
              CROSS-CAMERA VEHICLE REID & BLIND SPOT MONITORING
            </h1>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-[#8A634C] text-white tracking-wider">
              NHAI AI-ReID v2.0
            </span>
          </div>
          <p className="text-xs text-[#7A5A43] mt-1 leading-5">
            Continuous vehicle tracking continuity across adjacent highway CCTV gantries. Assigns Global Vehicle IDs (`GV-xxxx`) and predicts blind spot arrival times.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchCrossCameraData}
            disabled={loading}
            className="px-3 py-2 bg-[#EFE3D3] hover:bg-[#E2D2BD] text-[#6B4E3D] text-xs font-semibold rounded-lg transition-colors border border-[#D5C2B1] flex items-center gap-1.5"
          >
            <FiRefreshCw className={loading ? 'animate-spin' : ''} />
            Refresh Tracks
          </button>
          <button
            onClick={handleSimulate}
            disabled={simulating}
            className="px-4 py-2 bg-[#6B4E3D] hover:bg-[#5A3E2E] text-white text-xs font-semibold rounded-lg shadow transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            <FiPlay />
            {simulating ? 'Simulating Hop...' : '⚡ Run Live ReID Hop Simulation'}
          </button>
        </div>
      </div>

      {notice && (
        <div className="p-3 bg-[#E6F4EA] border border-[#A7F3D0] text-[#166534] rounded-lg text-xs flex items-center gap-2">
          <FiCheckCircle className="shrink-0 text-base" />
          <span>{notice}</span>
        </div>
      )}

      {/* Highway Gantry Topology Visualizer */}
      <div className="bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold text-[#6B4E3D] uppercase tracking-wider flex items-center gap-2">
            <FiCamera /> National Highway Gantry Topology & Kinematics Corridor
          </h2>
          <span className="text-[11px] font-medium text-[#8A634C] bg-[#EFE3D3] px-2 py-0.5 rounded">
            NH-44 Corridor (KM 210 — KM 219)
          </span>
        </div>

        {/* Nodes Timeline Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center py-2">
          {/* Node 1 */}
          <div className="bg-white border border-[#D5C2B1] p-3.5 rounded-lg text-center shadow-sm">
            <div className="inline-flex p-2 rounded-full bg-[#EFE3D3] text-[#6B4E3D] mb-1">
              <FiCamera className="text-base" />
            </div>
            <div className="text-xs font-bold text-[#6B4E3D]">CAM-01</div>
            <div className="text-[11px] text-[#8A634C]">KM 210.0</div>
            <div className="mt-1 text-[10px] text-[#2E7D5B] font-semibold bg-[#E6F4EA] py-0.5 px-1 rounded">ONLINE</div>
          </div>

          {/* Segment 1 */}
          <div className="text-center px-2 py-1 bg-[#F6EEE2] border border-dashed border-[#D5C2B1] rounded-lg">
            <div className="text-[10px] font-bold text-[#8A634C]">BLIND SPOT #1</div>
            <div className="text-[11px] font-semibold text-[#6B4E3D]">4.0 KM Gap</div>
            <div className="text-[9px] text-[#7A5A43]">Est. Travel: ~180s</div>
          </div>

          {/* Node 2 */}
          <div className="bg-white border border-[#D5C2B1] p-3.5 rounded-lg text-center shadow-sm">
            <div className="inline-flex p-2 rounded-full bg-[#EFE3D3] text-[#6B4E3D] mb-1">
              <FiCamera className="text-base" />
            </div>
            <div className="text-xs font-bold text-[#6B4E3D]">CAM-02</div>
            <div className="text-[11px] text-[#8A634C]">KM 214.0</div>
            <div className="mt-1 text-[10px] text-[#2E7D5B] font-semibold bg-[#E6F4EA] py-0.5 px-1 rounded">ONLINE</div>
          </div>

          {/* Segment 2 */}
          <div className="text-center px-2 py-1 bg-[#FDF2F2] border border-dashed border-[#F8B4B4] rounded-lg">
            <div className="text-[10px] font-bold text-[#9B1C1C]">BLIND SPOT #2</div>
            <div className="text-[11px] font-semibold text-[#9B1C1C]">5.0 KM Gap</div>
            <div className="text-[9px] text-[#B91C1C] font-semibold">⚠️ 1 Overdue Vehicle</div>
          </div>

          {/* Node 3 */}
          <div className="bg-white border border-[#D5C2B1] p-3.5 rounded-lg text-center shadow-sm">
            <div className="inline-flex p-2 rounded-full bg-[#EFE3D3] text-[#6B4E3D] mb-1">
              <FiCamera className="text-base" />
            </div>
            <div className="text-xs font-bold text-[#6B4E3D]">CAM-03</div>
            <div className="text-[11px] text-[#8A634C]">KM 219.0</div>
            <div className="mt-1 text-[10px] text-[#2E7D5B] font-semibold bg-[#E6F4EA] py-0.5 px-1 rounded">ONLINE</div>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Global Vehicle Tracks Table (2 cols) */}
        <div className="lg:col-span-2 bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold text-[#6B4E3D] uppercase tracking-wider flex items-center gap-2">
              <FiShield /> Active Global Vehicle Track Dossiers
            </h2>
            <span className="text-[11px] font-semibold text-[#6B4E3D] bg-[#EFE3D3] px-2.5 py-0.5 rounded">
              Total Tracks: {tracks.length}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E3D4C4] bg-[#EFE3D3] text-[11px] text-[#6B4E3D] font-bold uppercase">
                  <th className="py-2.5 px-3">Global Vehicle ID</th>
                  <th className="py-2.5 px-3">Class</th>
                  <th className="py-2.5 px-3">Current Camera</th>
                  <th className="py-2.5 px-3">Direction</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3D4C4] text-xs">
                {tracks.map((t) => (
                  <tr 
                    key={t.global_vehicle_id}
                    onClick={() => setSelectedTrack(t)}
                    className={`cursor-pointer transition-colors ${
                      selectedTrack?.global_vehicle_id === t.global_vehicle_id
                        ? 'bg-[#F3E6D7] font-medium'
                        : 'hover:bg-[#F6EEE2]'
                    }`}
                  >
                    <td className="py-3 px-3 font-bold text-[#6B4E3D] font-mono">
                      {t.global_vehicle_id}
                    </td>
                    <td className="py-3 px-3 capitalize">{t.vehicle_class}</td>
                    <td className="py-3 px-3">
                      {t.current_camera_id ? (
                        <span className="font-semibold text-[#4B3628] bg-[#EFE3D3] px-2 py-0.5 rounded text-[11px]">
                          {t.current_camera_id} (ByteTrack #{t.current_bytetrack_id})
                        </span>
                      ) : (
                        <span className="text-gray-500 italic">In Transit</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-[11px] font-semibold text-[#8A634C]">{t.direction_of_travel}</td>
                    <td className="py-3 px-3">
                      {t.status === 'ACTIVE' && (
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-[#E6F4EA] text-[#166534] border border-[#A7F3D0]">
                          ACTIVE
                        </span>
                      )}
                      {t.status === 'IN_TRANSIT' && (
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]">
                          IN TRANSIT
                        </span>
                      )}
                      {t.status === 'MISSING' && (
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-[#FDE8E8] text-[#9B1C1C] border border-[#F8B4B4] animate-pulse">
                          OVERDUE / BLIND SPOT
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedTrack(t); }}
                        className="p-1.5 bg-[#6B4E3D] text-white hover:bg-[#5A3E2E] rounded text-xs"
                        title="View Journey Dossier"
                      >
                        <FiEye />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Blind Spot Warnings & Selected Track Journey (1 col) */}
        <div className="space-y-6">
          {/* Blind Spot Alerts Panel */}
          <div className="bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl p-4 shadow-sm space-y-3">
            <h2 className="text-xs font-bold text-[#9B1C1C] uppercase tracking-wider flex items-center gap-2">
              <FiAlertTriangle className="text-base" /> Blind Spot Kinematics Alerts
            </h2>

            {blindSpotAlerts.length === 0 ? (
              <div className="p-3 bg-[#E6F4EA] text-[#166534] text-xs rounded-lg flex items-center gap-2">
                <FiCheckCircle />
                <span>All in-transit vehicles arrived on schedule. No blind spot anomalies detected.</span>
              </div>
            ) : (
              <div className="space-y-2">
                {blindSpotAlerts.map((alert) => (
                  <div key={alert.event_id} className="p-3 bg-[#FDE8E8] border border-[#F8B4B4] rounded-lg space-y-1 text-xs text-[#9B1C1C]">
                    <div className="flex items-center justify-between font-bold">
                      <span className="font-mono">{alert.global_vehicle_id} ({alert.vehicle_class.toUpperCase()})</span>
                      <span className="bg-[#9B1C1C] text-white text-[9px] px-1.5 py-0.5 rounded">OVERDUE</span>
                    </div>
                    <p className="text-[11px] text-[#7F1D1D]">{alert.message}</p>
                    <div className="text-[10px] text-[#991B1B] flex items-center justify-between pt-1 font-mono">
                      <span>Origin: {alert.origin_camera_id}</span>
                      <span>Target: {alert.expected_camera_id}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Selected Track Journey Timeline */}
          {selectedTrack && (
            <div className="bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl p-4 shadow-sm space-y-3">
              <div className="border-b border-[#E3D4C4] pb-2">
                <h3 className="text-xs font-bold text-[#6B4E3D] uppercase tracking-wider flex items-center gap-2">
                  <FiActivity /> Global Track Dossier: <span className="font-mono text-[#8A634C]">{selectedTrack.global_vehicle_id}</span>
                </h3>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#8A634C]">Vehicle Class:</span>
                  <strong className="capitalize">{selectedTrack.vehicle_class}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8A634C]">Direction of Travel:</span>
                  <strong>{selectedTrack.direction_of_travel}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8A634C]">Track Status:</span>
                  <strong className="font-mono">{selectedTrack.status}</strong>
                </div>
              </div>

              <div className="pt-2">
                <h4 className="text-[11px] font-bold text-[#6B4E3D] uppercase mb-2">Camera Hop Journey Timeline</h4>
                <div className="space-y-2 border-l-2 border-[#6B4E3D] pl-3">
                  {selectedTrack.journey_history && selectedTrack.journey_history.map((hop, idx) => (
                    <div key={idx} className="relative text-xs">
                      <div className="font-bold text-[#6B4E3D]">
                        Gantry {hop.camera_id}
                      </div>
                      <div className="text-[11px] text-[#8A634C]">
                        Local ByteTrack ID: <strong className="text-[#4B3628]">#{hop.bytetrack_id}</strong>
                      </div>
                      <div className="text-[10px] text-gray-600">
                        Status: <span className="font-semibold text-[#2E7D5B]">{hop.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CrossCameraTrackingPage;
