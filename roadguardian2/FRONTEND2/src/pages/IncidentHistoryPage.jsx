import React, { useState, useEffect } from 'react';
import { HiFunnel, HiMagnifyingGlass } from 'react-icons/hi2';
import incidentService from '../services/incidentService';
import Badge from '../components/common/Badge';

const IncidentHistoryPage = () => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Multi-Criteria Search State
  const [highwayFilter, setHighwayFilter] = useState('ALL');
  const [cameraFilter, setCameraFilter] = useState('ALL');
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [vehicleIdQuery, setVehicleIdQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        setLoading(true);
        const data = await incidentService.getIncidents();
        setIncidents(data);
      } catch (err) {
        console.error('Failed to fetch incidents:', err);
        setIncidents([
          { id: 1, incident_id: 'INC-8921', camera_id: 'CAM-02', highway: 'NH-44', severity: 'HIGH', confidence_score: 92.4, verification_status: 'VERIFIED', global_vehicle_id: 'GV-8820', timestamp: '2026-08-05 10:42:10 UTC', description: 'Vehicle collision on NH-44 KM 214' },
          { id: 2, incident_id: 'INC-8920', camera_id: 'CAM-01', highway: 'NH-44', severity: 'MEDIUM', confidence_score: 85.0, verification_status: 'CLOSED', global_vehicle_id: 'GV-8819', timestamp: '2026-08-05 10:30:00 UTC', description: 'Stationary truck on shoulder KM 210' },
          { id: 3, incident_id: 'INC-8919', camera_id: 'CAM-03', highway: 'NH-48', severity: 'LOW', confidence_score: 78.0, verification_status: 'VERIFIED', global_vehicle_id: 'GV-8822', timestamp: '2026-08-05 09:15:00 UTC', description: 'Debris hazard cleared on KM 219' },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchIncidents();
  }, []);

  const safeIncidents = Array.isArray(incidents) ? incidents : [];

  // Multi-Criteria Filtering Logic
  const filtered = safeIncidents.filter(inc => {
    if (!inc) return false;
    const matchHighway = highwayFilter === 'ALL' || (inc.highway && inc.highway === highwayFilter) || (inc.location && inc.location.includes(highwayFilter));
    const matchCam = cameraFilter === 'ALL' || (inc.camera_id && inc.camera_id.includes(cameraFilter));
    const matchSev = severityFilter === 'ALL' || (inc.severity && inc.severity === severityFilter);
    const matchStatus = statusFilter === 'ALL' || (inc.verification_status && inc.verification_status === statusFilter);
    const matchVehicle = !vehicleIdQuery || (inc.global_vehicle_id && inc.global_vehicle_id.toLowerCase().includes(vehicleIdQuery.toLowerCase()));
    return matchHighway && matchCam && matchSev && matchStatus && matchVehicle;
  });

  return (
    <div className="space-y-5 max-w-6xl mx-auto font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] text-[#4B3628]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D8C3AF] pb-3">
        <div>
          <h1 className="text-xl font-bold uppercase text-[#6B4E3D] flex items-center gap-2">
            INCIDENT SEARCH & MULTI-CRITERIA AUDIT ARCHIVE
          </h1>
          <p className="text-xs text-[#7A5A43] font-sans mt-1">
            Filter historical highway incident dossiers by Highway, Camera, Severity, Global Vehicle ID, and Operational Status.
          </p>
        </div>
      </div>

      {/* Multi-Criteria Search Bar */}
      <div className="bg-[#FCF8F2] p-4 rounded-xl border border-[#E3D4C4] shadow-sm space-y-3 font-mono text-xs">
        <div className="flex items-center gap-2 border-b border-[#D5C2B1] pb-2">
          <HiFunnel className="w-4 h-4 text-[#6B4E3D]" />
          <span className="font-bold text-[#6B4E3D] uppercase text-[11px]">Multi-Criteria Search Filters</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {/* Highway Filter */}
          <div>
            <label className="text-[10px] text-[#7A5A43] font-bold block mb-1">HIGHWAY:</label>
            <select
              value={highwayFilter}
              onChange={(e) => setHighwayFilter(e.target.value)}
              className="w-full bg-white border border-[#D5C2B1] rounded-lg p-1.5 font-bold text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
            >
              <option value="ALL">All Highways</option>
              <option value="NH-44">NH-44</option>
              <option value="NH-48">NH-48</option>
              <option value="NH-16">NH-16</option>
              <option value="NH-66">NH-66</option>
            </select>
          </div>

          {/* Camera Filter */}
          <div>
            <label className="text-[10px] text-[#7A5A43] font-bold block mb-1">CAMERA:</label>
            <select
              value={cameraFilter}
              onChange={(e) => setCameraFilter(e.target.value)}
              className="w-full bg-white border border-[#D5C2B1] rounded-lg p-1.5 font-bold text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
            >
              <option value="ALL">All Cameras</option>
              <option value="CAM-01">CAM-01</option>
              <option value="CAM-02">CAM-02</option>
              <option value="CAM-03">CAM-03</option>
            </select>
          </div>

          {/* Severity Filter */}
          <div>
            <label className="text-[10px] text-[#7A5A43] font-bold block mb-1">SEVERITY:</label>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="w-full bg-white border border-[#D5C2B1] rounded-lg p-1.5 font-bold text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
            >
              <option value="ALL">All Severities</option>
              <option value="HIGH">HIGH</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="LOW">LOW</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="text-[10px] text-[#7A5A43] font-bold block mb-1">STATUS:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-white border border-[#D5C2B1] rounded-lg p-1.5 font-bold text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
            >
              <option value="ALL">All Statuses</option>
              <option value="VERIFIED">VERIFIED</option>
              <option value="CLOSED">CLOSED</option>
            </select>
          </div>

          {/* Vehicle ID Query */}
          <div>
            <label className="text-[10px] text-[#7A5A43] font-bold block mb-1">VEHICLE ID:</label>
            <input
              type="text"
              placeholder="e.g. GV-8820"
              value={vehicleIdQuery}
              onChange={(e) => setVehicleIdQuery(e.target.value)}
              className="w-full bg-white border border-[#D5C2B1] rounded-lg p-1.5 text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D] font-bold"
            />
          </div>
        </div>
      </div>

      {/* Incident List Table */}
      <div className="bg-[#FCF8F2] p-4 rounded-xl border border-[#E3D4C4] space-y-3 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-[#EFE3D3] border-b border-[#D5C2B1] text-[#6B4E3D] uppercase text-[10px] font-bold">
              <tr>
                <th className="px-3 py-2.5">Incident ID</th>
                <th className="px-3 py-2.5">Highway / Location</th>
                <th className="px-3 py-2.5">Camera</th>
                <th className="px-3 py-2.5">Global Vehicle ID</th>
                <th className="px-3 py-2.5">Severity</th>
                <th className="px-3 py-2.5">Confidence</th>
                <th className="px-3 py-2.5">Status</th>
                <th className="px-3 py-2.5">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3D4C4] text-[#4B3628]">
              {filtered.map((inc, idx) => (
                <tr key={idx} className="hover:bg-[#F3E6D7] transition-colors">
                  <td className="px-3 py-2.5 text-[#6B4E3D] font-bold">#{inc.incident_id || `INC-892${inc.id}`}</td>
                  <td className="px-3 py-2.5 font-sans font-medium">{inc.location || 'NH-44 KM 214'}</td>
                  <td className="px-3 py-2.5 font-semibold">{inc.camera_id || 'CAM-02'}</td>
                  <td className="px-3 py-2.5 font-bold text-[#8A634C]">{inc.global_vehicle_id || 'GV-8820'}</td>
                  <td className="px-3 py-2.5">
                    <Badge variant={typeof inc.severity === 'string' ? inc.severity.toLowerCase() : 'high'}>{inc.severity || 'HIGH'}</Badge>
                  </td>
                  <td className="px-3 py-2.5 text-[#7A5A43]">{(inc.confidence_score || 92).toFixed(1)}%</td>
                  <td className="px-3 py-2.5">
                    <Badge variant={inc.verification_status === 'VERIFIED' ? 'confirmed' : 'unverified'}>{inc.verification_status || 'VERIFIED'}</Badge>
                  </td>
                  <td className="px-3 py-2.5 text-[#7A5A43]">{inc.timestamp || '2026-08-05 10:42:10 UTC'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default IncidentHistoryPage;
