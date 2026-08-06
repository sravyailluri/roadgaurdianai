import React from 'react';
import Badge from '../common/Badge';

const TrackListTable = ({ tracks = [], onSelectTrack, selectedTrackId }) => {
  if (!tracks || tracks.length === 0) {
    return (
      <div className="bg-white p-4 rounded border border-slate-300 font-mono text-xs text-slate-500 text-center shadow-xs">
        NO ACTIVE BYTETRACK OBJECT TRACKS
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded border border-slate-300 space-y-3 font-mono text-xs shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
        <h3 className="font-bold font-sans text-slate-900 text-xs uppercase tracking-wide">
          PERSISTENT BYTETRACK OBJECT MATRIX ({tracks.length} ACTIVE)
        </h3>
        <span className="text-[10px] text-slate-500 font-bold">2-STAGE IOU ASSOC</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-100 border-b border-slate-200 text-slate-600 uppercase text-[10px]">
            <tr>
              <th className="px-3 py-2">Track ID</th>
              <th className="px-3 py-2">Class</th>
              <th className="px-3 py-2">Confidence</th>
              <th className="px-3 py-2">Velocity</th>
              <th className="px-3 py-2">Lane</th>
              <th className="px-3 py-2">State</th>
              <th className="px-3 py-2">Lifetime</th>
              <th className="px-3 py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-800">
            {tracks.map((trk) => {
              const isSelected = selectedTrackId === trk.track_id;
              return (
                <tr 
                  key={trk.track_id} 
                  className={`hover:bg-slate-50 transition-colors cursor-pointer ${
                    isSelected ? 'bg-blue-50 font-bold' : ''
                  }`}
                  onClick={() => onSelectTrack && onSelectTrack(trk)}
                >
                  <td className="px-3 py-2.5 text-blue-700 font-bold">#{trk.track_id}</td>
                  <td className="px-3 py-2.5 text-slate-900">{trk.object_class}</td>
                  <td className="px-3 py-2.5 text-slate-700">{(trk.confidence * 100).toFixed(0)}%</td>
                  <td className="px-3 py-2.5 text-slate-900 font-bold">{trk.velocity ? `${trk.velocity.toFixed(1)} MPH` : '0.0 MPH'}</td>
                  <td className="px-3 py-2.5 text-slate-700">{trk.lane || 'Lane 1'}</td>
                  <td className="px-3 py-2.5">
                    <Badge variant={trk.state === 'MOVING' ? 'active' : trk.state === 'STATIONARY' ? 'warning' : 'info'}>
                      {trk.state}
                    </Badge>
                  </td>
                  <td className="px-3 py-2.5 text-slate-600">{trk.time_alive ? `${trk.time_alive.toFixed(1)}s` : '0s'}</td>
                  <td className="px-3 py-2.5 text-right">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectTrack && onSelectTrack(trk);
                      }}
                      className="px-2 py-0.5 rounded bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold shadow-2xs"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrackListTable;
