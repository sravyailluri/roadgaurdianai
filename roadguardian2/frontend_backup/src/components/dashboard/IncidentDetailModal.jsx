import React from 'react';
import { HiXMark, HiTruck, HiCheckCircle, HiArrowDownTray, HiDocumentText, HiShieldExclamation } from 'react-icons/hi2';
import Badge from '../common/Badge';

const IncidentDetailModal = ({ incident, onClose, onDispatch }) => {
  if (!incident) return null;

  const handleDownloadReport = () => {
    const incId = incident.id || incident.incident_id || 'INC-8921';
    window.open(`/api/v1/reports/${incId}/pdf`, '_blank', 'width=1000,height=800');
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white border border-slate-300 rounded max-w-3xl w-full p-6 space-y-5 text-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold font-sans text-slate-900">
                INCIDENT REPORT DETAILED DOSSIER
              </h2>
              <Badge variant={incident.priority?.toLowerCase() || 'high'}>
                {incident.priority || 'HIGH'} PRIORITY
              </Badge>
            </div>
            <p className="text-xs font-mono text-slate-500 mt-0.5">
              Incident ID: #{incident.id || 'INC-8921'} | Camera: {incident.camera || 'CAM-02'} | Location: {incident.location || 'NH-44 KM 214'}
            </p>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 rounded bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
          >
            <HiXMark className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Column Details Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left: Snapshot Evidence & Vehicle of Interest */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase text-slate-700">Snapshot Evidence Image</h4>
            <div className="relative rounded bg-slate-950 border border-slate-800 h-48 flex items-center justify-center overflow-hidden">
              {/* Simulated Bounding Box Overlay */}
              <div className="absolute top-10 left-12 p-1.5 rounded border border-red-500 bg-red-950/80 font-mono text-[10px] text-red-300">
                #TRK-02 [VEHICLE OF INTEREST: COLLISION]
              </div>
              <div className="text-center font-mono text-slate-400 text-xs">
                <p className="font-bold text-slate-200">CAM-02 SNAPSHOT FRAME</p>
                <p className="text-[10px] text-slate-500">NH-44 KM 214 • 13:42:10 UTC</p>
              </div>
            </div>

            {/* Vehicle of Interest (VOI) */}
            <div className="p-3 rounded bg-amber-50 border border-amber-200 font-mono text-xs space-y-1">
              <span className="text-amber-800 font-bold flex items-center gap-1.5">
                <HiShieldExclamation className="w-4 h-4 text-amber-600" /> VEHICLE OF INTEREST (VOI)
              </span>
              <p className="text-slate-800">Target Track: <strong>#TRK-02 (White SUV)</strong></p>
              <p className="text-slate-600 text-[11px]">Flag Reason: Sudden deceleration & stationary hazard in Lane 1</p>
            </div>
          </div>

          {/* Right: Operational Status & Technical AI Telemetry */}
          <div className="space-y-3 font-mono text-xs">
            <h4 className="text-xs font-bold uppercase text-slate-700">Verification & AI Confidence</h4>
            
            <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span>Verification Status:</span>
                <Badge variant={incident.status === 'Verified' ? 'confirmed' : 'unverified'}>
                  {incident.verification || 'Verified'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>AI Confidence Score:</span>
                <span className="font-bold text-blue-700">92.4% Bayesian Certainty</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Incident Type / Category:</span>
                <span className="font-bold text-slate-900">{incident.category || incident.type || incident.incident_type || 'Vehicle Collision'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Detection Timestamp:</span>
                <span className="text-slate-600">{incident.time || '13:42'} UTC</span>
              </div>
            </div>

            <h4 className="text-xs font-bold uppercase text-slate-700 pt-1">Incident Audit Timeline</h4>
            <div className="p-3 rounded bg-slate-50 border border-slate-200 space-y-1.5 text-[11px] text-slate-700">
              <div className="flex justify-between">
                <span>13:42:10 UTC</span>
                <span className="font-bold">Collision hazard flagged by YOLOv11</span>
              </div>
              <div className="flex justify-between text-blue-700">
                <span>13:42:14 UTC</span>
                <span className="font-bold">ByteTrack confirmed stationary state</span>
              </div>
              <div className="flex justify-between text-emerald-700">
                <span>13:42:25 UTC</span>
                <span className="font-bold">Automated emergency dispatch alert sent</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons: Dispatch Emergency, Close Incident, Download Report */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200">
          <button
            onClick={handleDownloadReport}
            className="px-3.5 py-2 rounded bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-mono text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <HiArrowDownTray className="w-4 h-4 text-slate-600" /> Download Incident Report
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <HiCheckCircle className="w-4 h-4" /> Close Incident
            </button>
            <button
              onClick={() => {
                if (onDispatch) onDispatch(incident);
                onClose();
              }}
              className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white font-mono text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <HiTruck className="w-4 h-4" /> Dispatch Emergency Response
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncidentDetailModal;
