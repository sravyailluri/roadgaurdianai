import React from 'react';
import { useNavigate } from 'react-router-dom';

const IncidentQueueTable = ({ incidents = [] }) => {
  const navigate = useNavigate();

  const defaultIncidents = [
    { id: 'INC-8921', time: '10:42', camera: 'CAM-02', location: 'KM 214', type: 'Collision', status: 'Verified' },
    { id: 'INC-8920', time: '10:30', camera: 'CAM-01', location: 'KM 210', type: 'Stopped Vehicle', status: 'Unverified' },
    { id: 'INC-8919', time: '10:14', camera: 'CAM-03', location: 'KM 219', type: 'Road Block', status: 'Verified' },
  ];

  const list = Array.isArray(incidents) && incidents.length > 0 ? incidents : defaultIncidents;

  return (
    <div className="bg-white border border-slate-300 rounded p-4 h-full flex flex-col justify-between shadow-xs">
      <div>
        <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
            Active Incidents
          </h2>
          <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-300">
            {list.length} Open
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-800">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-300 font-bold text-slate-700 uppercase">
                <th className="px-2 py-2">Time</th>
                <th className="px-2 py-2">Cam</th>
                <th className="px-2 py-2">Location</th>
                <th className="px-2 py-2">Incident</th>
                <th className="px-2 py-2">Status</th>
                <th className="px-2 py-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {list.map((inc) => (
                <tr key={inc.id} className="hover:bg-slate-50">
                  <td className="px-2 py-2.5 font-mono text-[11px] text-slate-600">{inc.time}</td>
                  <td className="px-2 py-2.5 font-bold text-blue-700">{inc.camera}</td>
                  <td className="px-2 py-2.5 font-medium text-slate-800">{inc.location}</td>
                  <td className="px-2 py-2.5 font-bold text-slate-900">{inc.type}</td>
                  <td className="px-2 py-2.5">
                    <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded ${
                      inc.status === 'Verified' || inc.status === 'CONFIRMED' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-50 text-amber-800 border border-amber-300'
                    }`}>
                      {inc.status}
                    </span>
                  </td>
                  <td className="px-2 py-2.5 text-right">
                    <button
                      onClick={() => navigate(`/incidents/${inc.id}`)}
                      className="px-2.5 py-1 rounded bg-blue-700 hover:bg-blue-800 text-white font-bold text-[11px] transition-colors"
                    >
                      View
                    </button>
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

export default IncidentQueueTable;
