import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import HighwayOverviewDiagram from '../components/dashboard/HighwayOverviewDiagram';
import VehicleJourneyTracker from '../components/dashboard/VehicleJourneyTracker';
import OperatorDecisionPanel from '../components/dashboard/OperatorDecisionPanel';
import EmergencyResourcePanel from '../components/dashboard/EmergencyResourcePanel';
import ChronologicalTimeline from '../components/dashboard/ChronologicalTimeline';

const IncidentDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const incidentId = id || 'INC-8921';

  const [operatorNotes, setOperatorNotes] = useState(
    'Operator OP-8492: Verified stationary SUV in Lane 1 via CCTV feed. Collision IoU overlap confirmed. Emergency patrol Unit 9 and 108 ambulance dispatched.'
  );
  const [notesSaved, setNotesSaved] = useState(false);
  const [techDetailsExpanded, setTechDetailsExpanded] = useState(false);

  const lifecycleStages = [
    { label: 'Detected', done: true },
    { label: 'Candidate', done: true },
    { label: 'Verified', done: true },
    { label: 'Operator Review', active: true },
    { label: 'Dispatched', done: false },
    { label: 'Monitoring', done: false },
    { label: 'Resolved', done: false },
    { label: 'Closed', done: false }
  ];

  const handleSaveNotes = () => {
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 3000);
  };

  const handleDownloadPDF = () => {
    window.open(`/api/v1/reports/${incidentId}/pdf`, '_blank', 'width=1000,height=800');
  };

  const handleDispatchEmergency = () => {
    alert(`Emergency Dispatch Initiated for Incident #${incidentId} on NH-44 KM 214!`);
  };

  const handleNotifyPolice = () => {
    alert(`Highway Police Notification Sent for Incident #${incidentId}!`);
  };

  const handleCloseIncident = () => {
    alert(`Incident #${incidentId} closed and archived.`);
    navigate('/incidents');
  };

  return (
    <div className="space-y-4 max-w-6xl mx-auto text-slate-900 pb-10">
      {/* Header & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-300 pb-3">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/dashboard')} 
            className="px-3 py-1.5 rounded bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition-colors"
          >
            ← Back to Dashboard
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-slate-900">Incident Dossier #{incidentId}</h1>
              <span className="px-2 py-0.5 text-xs font-bold rounded bg-red-100 text-red-800 border border-red-200">HIGH SEVERITY</span>
            </div>
            <p className="text-xs text-slate-600">Location: <strong>NH-44 KM 214</strong> | Camera: <strong>CAM-02</strong> | Status: <strong>Verified & Open</strong></p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button onClick={handleNotifyPolice} className="px-3 py-1.5 rounded bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold">Notify Police</button>
          <button onClick={handleDispatchEmergency} className="px-3 py-1.5 rounded bg-red-600 hover:bg-red-700 text-white text-xs font-semibold">Dispatch Emergency</button>
          <button onClick={handleDownloadPDF} className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold">Download PDF Report</button>
          <button onClick={handleCloseIncident} className="px-3 py-1.5 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold">Close Incident</button>
        </div>
      </div>

      {/* Module 1: Incident Lifecycle Management Stepper */}
      <div className="bg-white border border-slate-300 rounded p-3 space-y-1.5">
        <div className="flex justify-between items-center border-b border-slate-200 pb-1">
          <h3 className="font-semibold uppercase text-slate-800 text-xs">Module 1: Incident Lifecycle Management</h3>
          <span className="text-[10px] font-mono text-slate-500">Current Stage: <strong>OPERATOR REVIEW ACTIVE</strong></span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 font-mono text-[10px] text-center pt-1">
          {lifecycleStages.map((st, idx) => (
            <div 
              key={idx} 
              className={`p-1.5 rounded border ${
                st.active 
                  ? 'bg-amber-100 border-amber-400 text-amber-950 font-bold ring-2 ring-amber-400/50' 
                  : st.done 
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold' 
                    : 'bg-slate-50 border-slate-200 text-slate-400'
              }`}
            >
              <span className="block text-[9px] text-slate-400 font-sans">{idx + 1}</span>
              <span>{st.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Module 2: Highway Overview Schematic */}
      <HighwayOverviewDiagram />

      {/* Module 3: Vehicle Journey Flow */}
      <VehicleJourneyTracker />

      {/* Grid Content: Video & Evidence vs Decision & Resources */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
        {/* Left Column: Video & Evidence Snapshots */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-slate-300 rounded p-3 space-y-2">
            <div className="flex justify-between font-semibold border-b border-slate-200 pb-1">
              <span>CCTV Incident Replay Feed (CAM-02)</span>
              <span className="text-slate-500 font-mono">10:42:10 UTC</span>
            </div>
            <div className="h-72 bg-slate-950 rounded flex flex-col items-center justify-center text-slate-400">
              <p className="font-semibold text-slate-200">CAM-02 Highway Replay Feed</p>
              <p className="text-xs text-slate-500 mt-1">Recorded: 10:42:10 UTC • NH-44 KM 214</p>
            </div>
          </div>

          {/* Module 7: Evidence Viewer */}
          <div className="bg-white border border-slate-300 rounded p-3 space-y-2">
            <div className="flex justify-between items-center border-b border-slate-200 pb-1">
              <h3 className="font-semibold uppercase text-slate-800">Module 7: Key Evidence Viewer & Media Package</h3>
              <button onClick={handleDownloadPDF} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold">Download Evidence Package</button>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center font-mono">
              <div className="p-2 rounded bg-slate-50 border border-slate-200">
                <div className="h-24 bg-slate-900 rounded flex items-center justify-center text-slate-400 text-[11px]">Before Event (-15s)</div>
                <span className="text-[10px] text-slate-600 block mt-1">10:41:55 UTC</span>
              </div>
              <div className="p-2 rounded bg-red-50 border border-red-200">
                <div className="h-24 bg-slate-900 rounded flex items-center justify-center text-red-400 text-[11px] font-bold">Incident Keyframe</div>
                <span className="text-[10px] text-red-800 font-bold block mt-1">10:42:10 UTC</span>
              </div>
              <div className="p-2 rounded bg-slate-50 border border-slate-200">
                <div className="h-24 bg-slate-900 rounded flex items-center justify-center text-slate-400 text-[11px]">After Event (+30s)</div>
                <span className="text-[10px] text-slate-600 block mt-1">10:42:40 UTC</span>
              </div>
            </div>
          </div>

          {/* Operator Observation Notes */}
          <div className="bg-white border border-slate-300 rounded p-3 space-y-2">
            <div className="flex justify-between items-center border-b border-slate-200 pb-1">
              <h3 className="font-semibold uppercase text-slate-800">Operator Observation Notes</h3>
              {notesSaved && <span className="text-emerald-700 font-bold">✓ Notes Saved</span>}
            </div>
            <textarea
              rows={3}
              value={operatorNotes}
              onChange={(e) => setOperatorNotes(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded p-2 text-xs text-slate-900 focus:outline-none focus:border-blue-600"
            />
            <div className="flex justify-end">
              <button onClick={handleSaveNotes} className="px-3 py-1.5 rounded bg-blue-700 text-white font-semibold">Save Notes</button>
            </div>
          </div>
        </div>

        {/* Right Column: Decision Panel & Resource Panel */}
        <div className="space-y-4">
          {/* Module 4: Operator Decision Panel */}
          <OperatorDecisionPanel onAuthorize={handleDispatchEmergency} />

          {/* Module 5: Emergency Resource Panel */}
          <EmergencyResourcePanel />
        </div>
      </div>

      {/* Module 6: Chronological Timeline */}
      <ChronologicalTimeline />

      {/* Advanced Technical Details (Collapsible Section) */}
      <div className="bg-white border border-slate-300 rounded overflow-hidden text-xs">
        <button
          onClick={() => setTechDetailsExpanded(!techDetailsExpanded)}
          className="w-full p-3 bg-slate-100 hover:bg-slate-200 flex justify-between font-semibold text-slate-800"
        >
          <span>Advanced Technical Details</span>
          <span>{techDetailsExpanded ? '▲ Collapse' : '▼ Expand'}</span>
        </button>
        {techDetailsExpanded && (
          <div className="p-3 border-t border-slate-300 bg-slate-50 grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono">
            <div className="p-2 bg-white border rounded">
              <span className="text-slate-500 text-[10px] block">YOLO Perception</span>
              <strong>96.2% Certainty</strong>
            </div>
            <div className="p-2 bg-white border rounded">
              <span className="text-slate-500 text-[10px] block">ByteTrack IoU</span>
              <strong>2-Stage (0.94)</strong>
            </div>
            <div className="p-2 bg-white border rounded">
              <span className="text-slate-500 text-[10px] block">Multimodal Fusion Score</span>
              <strong>92.4 / 100</strong>
            </div>
            <div className="p-2 bg-white border rounded">
              <span className="text-slate-500 text-[10px] block">Sensor Sync Latency</span>
              <strong>3.8ms</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IncidentDetailPage;
