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
    window.open(`http://localhost:8000/api/v1/reports/${incidentId}/pdf`, '_blank');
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
    <div className="space-y-4 max-w-6xl mx-auto text-[#4B3628] font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] pb-10">
      {/* Header & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8C3AF] pb-3">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/dashboard')} 
            className="px-3.5 py-1.5 rounded-lg bg-[#EFE3D3] hover:bg-[#E2D2BD] border border-[#D5C2B1] text-[#6B4E3D] text-xs font-semibold transition-colors cursor-pointer"
          >
            ← Back to Dashboard
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-[#6B4E3D]">Incident Dossier #{incidentId}</h1>
              <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-[#FDE8E8] text-[#9B1C1C] border border-[#F8B4B4]">HIGH SEVERITY</span>
            </div>
            <p className="text-xs text-[#7A5A43] mt-0.5">Location: <strong>NH-44 KM 214</strong> | Camera: <strong>CAM-02</strong> | Status: <strong>Verified & Open</strong></p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button onClick={handleNotifyPolice} className="px-3.5 py-1.5 rounded-lg bg-[#8A634C] hover:bg-[#6B4E3D] text-white text-xs font-semibold cursor-pointer">Notify Police</button>
          <button onClick={handleDispatchEmergency} className="px-3.5 py-1.5 rounded-lg bg-[#9B1C1C] hover:bg-[#771515] text-white text-xs font-semibold cursor-pointer">Dispatch Emergency</button>
          <button onClick={handleDownloadPDF} className="px-3.5 py-1.5 rounded-lg bg-[#6B4E3D] hover:bg-[#5A3E2E] text-white text-xs font-semibold cursor-pointer">Download PDF Report</button>
          <button onClick={handleCloseIncident} className="px-3.5 py-1.5 rounded-lg bg-[#166534] hover:bg-[#115229] text-white text-xs font-semibold cursor-pointer">Close Incident</button>
        </div>
      </div>

      {/* Module 1: Incident Lifecycle Management Stepper */}
      <div className="bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl p-4 space-y-2 shadow-sm">
        <div className="flex justify-between items-center border-b border-[#D5C2B1] pb-2">
          <h3 className="font-bold uppercase text-[#6B4E3D] text-xs">Module 1: Incident Lifecycle Management</h3>
          <span className="text-[10px] font-mono text-[#7A5A43]">Current Stage: <strong>OPERATOR REVIEW ACTIVE</strong></span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 font-mono text-[10px] text-center pt-1">
          {lifecycleStages.map((st, idx) => (
            <div 
              key={idx} 
              className={`p-1.5 rounded-lg border ${
                st.active 
                  ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#92400E] font-bold ring-2 ring-[#FDE68A]/50' 
                  : st.done 
                    ? 'bg-[#E6F4EA] border-[#A7F3D0] text-[#166534] font-semibold' 
                    : 'bg-[#EFE3D3] border-[#D5C2B1] text-[#7A5A43]'
              }`}
            >
              <span className="block text-[9px] opacity-70 font-sans">{idx + 1}</span>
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
          <div className="bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl p-4 space-y-2 shadow-sm">
            <div className="flex justify-between font-bold border-b border-[#D5C2B1] pb-2 text-[#6B4E3D]">
              <span>CCTV Incident Replay Feed (CAM-02)</span>
              <span className="text-[#7A5A43] font-mono">10:42:10 UTC</span>
            </div>
            <div className="h-72 bg-slate-950 rounded-lg overflow-hidden border border-slate-800 relative flex items-center justify-center">
              <video 
                src="/videos/cam2.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-xs px-2.5 py-1 rounded text-white font-mono text-[10px] z-10 border border-slate-700">
                🔴 REPLAY: CAM-02 (NH-44 KM 214)
              </div>
            </div>
          </div>

          {/* Module 7: Evidence Viewer */}
          <div className="bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl p-4 space-y-2 shadow-sm">
            <div className="flex justify-between items-center border-b border-[#D5C2B1] pb-2">
              <h3 className="font-bold uppercase text-[#6B4E3D]">Module 7: Key Evidence Viewer & Media Package</h3>
              <button onClick={handleDownloadPDF} className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-[#EFE3D3] hover:bg-[#E2D2BD] border border-[#D5C2B1] text-[#6B4E3D] font-bold cursor-pointer">Download Evidence Package</button>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center font-mono">
              <div className="p-2 rounded-lg bg-[#EFE3D3] border border-[#D5C2B1]">
                <div className="h-24 bg-slate-950 rounded-md flex items-center justify-center text-slate-400 text-[11px]">Before Event (-15s)</div>
                <span className="text-[10px] text-[#7A5A43] block mt-1">10:41:55 UTC</span>
              </div>
              <div className="p-2 rounded-lg bg-[#FDE8E8] border border-[#F8B4B4]">
                <div className="h-24 bg-slate-950 rounded-md flex items-center justify-center text-red-400 text-[11px] font-bold">Incident Keyframe</div>
                <span className="text-[10px] text-[#9B1C1C] font-bold block mt-1">10:42:10 UTC</span>
              </div>
              <div className="p-2 rounded-lg bg-[#EFE3D3] border border-[#D5C2B1]">
                <div className="h-24 bg-slate-950 rounded-md flex items-center justify-center text-slate-400 text-[11px]">After Event (+30s)</div>
                <span className="text-[10px] text-[#7A5A43] block mt-1">10:42:40 UTC</span>
              </div>
            </div>
          </div>

          {/* Operator Observation Notes */}
          <div className="bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl p-4 space-y-2 shadow-sm">
            <div className="flex justify-between items-center border-b border-[#D5C2B1] pb-2">
              <h3 className="font-bold uppercase text-[#6B4E3D]">Operator Observation Notes</h3>
              {notesSaved && <span className="text-[#166534] font-bold">✓ Notes Saved</span>}
            </div>
            <textarea
              rows={3}
              value={operatorNotes}
              onChange={(e) => setOperatorNotes(e.target.value)}
              className="w-full bg-white border border-[#D5C2B1] rounded-lg p-2.5 text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
            />
            <div className="flex justify-end">
              <button onClick={handleSaveNotes} className="px-4 py-1.5 rounded-lg bg-[#6B4E3D] hover:bg-[#5A3E2E] text-white font-semibold text-xs cursor-pointer shadow">Save Notes</button>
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
      <div className="bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl overflow-hidden text-xs shadow-sm">
        <button
          onClick={() => setTechDetailsExpanded(!techDetailsExpanded)}
          className="w-full p-3.5 bg-[#EFE3D3] hover:bg-[#E2D2BD] flex justify-between font-bold text-[#6B4E3D] transition-colors cursor-pointer"
        >
          <span>Advanced Technical Details</span>
          <span>{techDetailsExpanded ? '▲ Collapse' : '▼ Expand'}</span>
        </button>
        {techDetailsExpanded && (
          <div className="p-4 border-t border-[#D5C2B1] bg-[#FCF8F2] grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono">
            <div className="p-2.5 bg-white border border-[#D5C2B1] rounded-lg">
              <span className="text-[#7A5A43] text-[10px] block">YOLO Perception</span>
              <strong className="text-[#6B4E3D]">96.2% Certainty</strong>
            </div>
            <div className="p-2.5 bg-white border border-[#D5C2B1] rounded-lg">
              <span className="text-[#7A5A43] text-[10px] block">ByteTrack IoU</span>
              <strong className="text-[#6B4E3D]">2-Stage (0.94)</strong>
            </div>
            <div className="p-2.5 bg-white border border-[#D5C2B1] rounded-lg">
              <span className="text-[#7A5A43] text-[10px] block">Multimodal Fusion Score</span>
              <strong className="text-[#6B4E3D]">92.4 / 100</strong>
            </div>
            <div className="p-2.5 bg-white border border-[#D5C2B1] rounded-lg">
              <span className="text-[#7A5A43] text-[10px] block">Sensor Sync Latency</span>
              <strong className="text-[#6B4E3D]">3.8ms</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IncidentDetailPage;
