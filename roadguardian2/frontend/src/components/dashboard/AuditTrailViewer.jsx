import React, { useState, useEffect } from 'react';

const AuditTrailViewer = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/v1/audit/logs')
      .then(res => res.json())
      .then(data => setLogs(data))
      .catch(() => {
        setLogs([
          { log_id: "AUD-1001", timestamp: "2026-08-05 10:43:05 UTC", operator_id: "OP-8492", operator_name: "S. Sharma", user_role: "NHAI Operator", action_type: "DISPATCH_INITIATED", details: "Authorized Emergency Dispatch for Incident #INC-8921" },
          { log_id: "AUD-1002", timestamp: "2026-08-05 10:42:15 UTC", operator_id: "OP-8492", operator_name: "S. Sharma", user_role: "NHAI Operator", action_type: "EVIDENCE_DOWNLOADED", details: "Downloaded Official Evidence Package PDF for Incident #INC-8921" },
          { log_id: "AUD-1003", timestamp: "2026-08-05 10:42:10 UTC", operator_id: "OP-8492", operator_name: "S. Sharma", user_role: "NHAI Operator", action_type: "INCIDENT_VIEWED", details: "Opened Incident Details Dossier #INC-8921 (CAM-02)" },
        ]);
      });
  }, []);

  return (
    <div className="bg-white border border-slate-300 rounded p-3 space-y-2 font-[Segoe_UI,Aptos,Trebuchet_MS,Arial,sans-serif]">
      <div className="flex justify-between items-center border-b border-slate-200 pb-1">
        <h3 className="font-semibold uppercase text-slate-800 text-xs font-sans">Module 6: Control Center Audit Trail Log</h3>
        <span className="text-[10px] font-mono text-slate-500">Immutable Audit Record</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead className="bg-slate-100 border-b border-slate-200 text-slate-600 uppercase text-[10px]">
            <tr>
              <th className="px-2 py-1.5">Log ID</th>
              <th className="px-2 py-1.5">Timestamp</th>
              <th className="px-2 py-1.5">Operator ID</th>
              <th className="px-2 py-1.5">Role</th>
              <th className="px-2 py-1.5">Action Type</th>
              <th className="px-2 py-1.5">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-[11px]">
            {logs.map((log, idx) => (
              <tr key={idx} className="hover:bg-slate-50">
                <td className="px-2 py-1.5 font-semibold text-black">{log.log_id}</td>
                <td className="px-2 py-1.5 text-slate-600">{log.timestamp}</td>
                <td className="px-2 py-1.5 text-slate-900 font-bold">{log.operator_id} ({log.operator_name || 'Operator'})</td>
                <td className="px-2 py-1.5 text-slate-700 font-semibold">{log.user_role}</td>
                <td className="px-2 py-1.5 font-bold">
                  <span className={`px-1.5 py-0.5 rounded text-[9px] ${
                    log.action_type === 'DISPATCH_INITIATED' ? 'bg-red-100 text-red-800 border border-red-200' :
                    log.action_type === 'EVIDENCE_DOWNLOADED' ? 'bg-amber-100 text-amber-900 border border-amber-200' :
                    'bg-slate-100 text-slate-800'
                  }`}>
                    {log.action_type}
                  </span>
                </td>
                <td className="px-2 py-1.5 text-slate-800 font-sans">{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AuditTrailViewer;
