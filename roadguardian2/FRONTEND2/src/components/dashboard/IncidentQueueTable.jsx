import React from 'react';
import { useNavigate } from 'react-router-dom';

const IncidentQueueTable = ({ incidents = [] }) => {
  const navigate = useNavigate();

  const defaultIncidents = [
    { id: 'INC-8921', time: '10:42', camera: 'CAM-02', location: 'NH-44 KM 214', type: 'Collision', status: 'CONFIRMED' },
    { id: 'INC-8920', time: '10:30', camera: 'CAM-01', location: 'NH-44 KM 210', type: 'Stalled Vehicle', status: 'UNVERIFIED' },
    { id: 'INC-8919', time: '10:14', camera: 'CAM-03', location: 'NH-48 KM 45', type: 'Carriageway Debris', status: 'CONFIRMED' },
    { id: 'INC-8918', time: '09:45', camera: 'CAM-04', location: 'NH-16 KM 180', type: 'Heavy Traffic', status: 'RESOLVED' },
    { id: 'INC-8917', time: '08:20', camera: 'CAM-01', location: 'NH-44 KM 210', type: 'False Alarm', status: 'DISMISSED' },
  ];

  const list = Array.isArray(incidents) && incidents.length > 0 ? incidents : defaultIncidents;

  return (
    <div className="bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl p-4 h-full flex flex-col justify-between shadow-sm font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] text-[#4B3628]">
      <div>
        <div className="flex items-center justify-between border-b border-[#D5C2B1] pb-2 mb-3">
          <h2 className="text-xs font-bold text-[#6B4E3D] uppercase tracking-wider">
            ACTIVE INCIDENTS
          </h2>
          <span className="text-[11px] font-bold text-[#166534] bg-[#E6F4EA] px-2.5 py-0.5 rounded-md border border-[#A7F3D0]">
            {list.length} Open
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-[#EFE3D3] border-b border-[#D5C2B1] font-bold text-[#6B4E3D] uppercase text-[10px]">
                <th className="px-2 py-2 w-[45px]">Time</th>
                <th className="px-2 py-2 w-[60px]">Cam</th>
                <th className="px-2 py-2">Location</th>
                <th className="px-2 py-2">Incident</th>
                <th className="px-2 py-2">Status</th>
                <th className="px-2 py-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3D4C4]">
              {list.map((inc) => {
                const timeStr = inc.time || (inc.timestamp ? inc.timestamp.substring(11, 16) : '10:42');
                const camStr = inc.camera || inc.camera_id || (inc.camera_name ? inc.camera_name.split(' ')[0] : 'CAM-01');
                const locStr = inc.location || 'NH-44 KM 214';
                const typeStr = inc.type || inc.description || inc.severity || 'Collision';
                const statusStr = inc.status || 'CONFIRMED';
                const incId = inc.id || 'INC-8921';

                const isConfirmed = statusStr === 'CONFIRMED' || statusStr === 'Verified' || statusStr === 'CRITICAL';
                const isResolved = statusStr === 'RESOLVED' || statusStr === 'CLOSED';
                const isDismissed = statusStr === 'DISMISSED';

                return (
                  <tr key={incId} className="hover:bg-[#F3E6D7] transition-colors">
                    <td className="px-2 py-2 font-mono text-[11px] text-[#7A5A43] whitespace-nowrap">{timeStr}</td>
                    <td className="px-2 py-2 font-bold text-[#6B4E3D] whitespace-nowrap">{camStr}</td>
                    <td className="px-2 py-2 font-sans font-medium text-[#4B3628] truncate max-w-[110px]" title={locStr}>
                      {locStr}
                    </td>
                    <td className="px-2 py-2 font-bold text-[#8A634C] truncate max-w-[100px]" title={typeStr}>
                      {typeStr}
                    </td>
                    <td className="px-2 py-2 whitespace-nowrap">
                      <span className={`px-2 py-0.5 text-[9px] font-bold rounded ${
                        isConfirmed 
                          ? 'bg-[#E6F4EA] text-[#166534] border border-[#A7F3D0]' 
                          : isResolved
                            ? 'bg-[#EFE3D3] text-[#7A5A43] border border-[#D5C2B1]'
                            : isDismissed
                              ? 'bg-[#EFE3D3] text-[#7A5A43] border border-[#D5C2B1]'
                              : 'bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]'
                      }`}>
                        {statusStr}
                      </span>
                    </td>
                    <td className="px-2 py-2 text-right whitespace-nowrap">
                      <button
                        onClick={() => navigate(`/incidents/${incId}`)}
                        className="px-2.5 py-1 rounded-md bg-[#6B4E3D] hover:bg-[#5A3E2E] text-white font-bold text-[10px] transition-colors cursor-pointer shadow-xs"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default IncidentQueueTable;
