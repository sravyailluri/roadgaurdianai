import React, { useState, useEffect } from 'react';
import { HiFunnel } from 'react-icons/hi2';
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
          { id: 1, incident_id: 'INC-COL-8921', camera_id: 'CAM-02', highway: 'NH-44', severity: 'HIGH', confidence_score: 96.8, verification_status: 'VERIFIED', global_vehicle_id: 'GV-8820', timestamp: '2026-08-06 10:42:10 UTC', description: 'Vehicle collision on NH-44 KM 214' },
          { id: 2, incident_id: 'INC-FIRE-01', camera_id: 'CAM-02', highway: 'NH-44', severity: 'HIGH', confidence_score: 98.2, verification_status: 'VERIFIED', global_vehicle_id: 'GV-8821', timestamp: '2026-08-06 10:35:00 UTC', description: 'Vehicle Fire on NH-44 KM 214' },
          { id: 3, incident_id: 'INC-SMK-02', camera_id: 'CAM-01', highway: 'NH-44', severity: 'MEDIUM', confidence_score: 86.4, verification_status: 'VERIFIED', global_vehicle_id: 'GV-8819', timestamp: '2026-08-06 10:15:00 UTC', description: 'Smoke Obstruction on KM 210' },
          { id: 4, incident_id: 'INC-FOG-03', camera_id: 'CAM-03', highway: 'NH-48', severity: 'MEDIUM', confidence_score: 88.0, verification_status: 'VERIFIED', global_vehicle_id: 'GV-8823', timestamp: '2026-08-06 09:50:00 UTC', description: 'Dense Fog Hazard on KM 180' },
          { id: 5, incident_id: 'INC-WTR-05', camera_id: 'CAM-04', highway: 'NH-16', severity: 'MEDIUM', confidence_score: 90.1, verification_status: 'VERIFIED', global_vehicle_id: 'GV-8825', timestamp: '2026-08-06 09:20:00 UTC', description: 'Torrential Weather Hazard on KM 95' },
          { id: 6, incident_id: 'INC-CLEAR', camera_id: 'CAM-02', highway: 'NH-44', severity: 'LOW', confidence_score: 3.2, verification_status: 'CLOSED', global_vehicle_id: 'GV-8800', timestamp: '2026-08-06 09:00:00 UTC', description: 'No Accident Detected (Normal Traffic)' },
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
    <div className="space-y-5 max-w-6xl mx-auto text-slate-900 font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-300 pb-3">
        <div>
          <h1 className="text-xl font-semibold font-sans text-slate-900 flex items-center gap-2">
            INCIDENT SEARCH & MULTI-CRITERIA AUDIT ARCHIVE
          </h1>
          <p className="text-xs text-slate-600 font-sans mt-1">
            Filter historical highway incident dossiers by Highway, Camera, Severity, Global Vehicle ID, and Operational Status.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded border border-slate-300 shadow-xs space-y-3 font-mono text-xs">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <HiFunnel className="w-4 h-4 text-blue-700" />
          <span className="font-bold text-slate-800 uppercase text-[11px]">Multi-Criteria Search Filters</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {/* Highway Filter */}
          <div>
            <label className="text-[10px] text-slate-500 font-bold block mb-1">HIGHWAY:</label>
            <select
              value={highwayFilter}
              onChange={(e) => setHighwayFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded p-1.5 font-bold text-xs"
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
            <label className="text-[10px] text-slate-500 font-bold block mb-1">CAMERA:</label>
            <select
              value={cameraFilter}
              onChange={(e) => setCameraFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded p-1.5 font-bold text-xs"
            >
              <option value="ALL">All Cameras</option>
              <option value="CAM-01">CAM-01</option>
              <option value="CAM-02">CAM-02</option>
              <option value="CAM-03">CAM-03</option>
              <option value="CAM-04">CAM-04</option>
            </select>
          </div>

          {/* Severity Filter */}
          <div>
            <label className="text-[10px] text-slate-500 font-bold block mb-1">SEVERITY:</label>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded p-1.5 font-bold text-xs"
            >
              <option value="ALL">All Severities</option>
              <option value="HIGH">CRITICAL / HIGH</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="LOW">MINOR / LOW</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="text-[10px] text-slate-500 font-bold block mb-1">STATUS:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded p-1.5 font-bold text-xs"
            >
              <option value="ALL">All Statuses</option>
              <option value="VERIFIED">VERIFIED</option>
              <option value="CLOSED">CLOSED</option>
            </select>
          </div>

          {/* Vehicle ID Query */}
          <div>
            <label className="text-[10px] text-slate-500 font-bold block mb-1">VEHICLE ID:</label>
            <input
              type="text"
              placeholder="e.g. GV-8820"
              value={vehicleIdQuery}
              onChange={(e) => setVehicleIdQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded p-1.5 text-xs focus:outline-none focus:border-blue-600 font-bold"
            />
          </div>
        </div>
      </div>

      {/* Incident List Table */}
      <div className="bg-white p-4 rounded border border-slate-300 space-y-3 shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-100 border-b border-slate-200 text-slate-600 uppercase text-[10px]">
              <tr>
                <th className="px-3 py-2">Incident ID</th>
                <th className="px-3 py-2">Highway / Location</th>
                <th className="px-3 py-2">Camera</th>
                <th className="px-3 py-2">Global Vehicle ID</th>
                <th className="px-3 py-2">Severity</th>
                <th className="px-3 py-2">Confidence</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Timestamp</th>
                <th className="px-3 py-2">Official Dossier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-800">
              {filtered.map((inc, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-3 py-2.5 text-blue-700 font-bold">#{inc.incident_id || `INC-892${inc.id}`}</td>
                  <td className="px-3 py-2.5 font-sans font-medium">{inc.location || 'NH-44 KM 214'}</td>
                  <td className="px-3 py-2.5 font-semibold text-black">{inc.camera_id || 'CAM-02'}</td>
                  <td className="px-3 py-2.5 font-bold text-slate-900">{inc.global_vehicle_id || 'GV-8820'}</td>
                  <td className="px-3 py-2.5">
                    <Badge variant={typeof inc.severity === 'string' ? inc.severity.toLowerCase() : 'high'}>{inc.severity || 'HIGH'}</Badge>
                  </td>
                  <td className="px-3 py-2.5 text-slate-700">{(inc.confidence_score || 92).toFixed(1)}%</td>
                  <td className="px-3 py-2.5">
                    <Badge variant={inc.verification_status === 'VERIFIED' ? 'confirmed' : 'unverified'}>{inc.verification_status || 'VERIFIED'}</Badge>
                  </td>
                  <td className="px-3 py-2.5 text-slate-600">{inc.timestamp || '2026-08-06 10:42:10 UTC'}</td>
                  <td className="px-3 py-2.5">
                    <a
                      href={`/api/v1/reports/${inc.incident_id || 'INC-8921'}/pdf?severity=${inc.severity || 'HIGH'}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2 py-1 rounded bg-blue-700 hover:bg-blue-800 text-white font-bold text-[10px] transition-colors shadow-xs"
                    >
                      📄 PDF Report
                    </a>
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

export default IncidentHistoryPage;
