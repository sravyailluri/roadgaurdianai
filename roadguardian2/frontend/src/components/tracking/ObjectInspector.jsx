import React from 'react';
import { HiEye, HiXMark, HiClock } from 'react-icons/hi2';
import Badge from '../common/Badge';

const ObjectInspector = ({ track, onClose }) => {
  if (!track) return null;

  return (
    <div className="bg-white p-4 rounded border border-slate-300 space-y-3 font-mono text-xs shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded bg-blue-50 border border-blue-200 text-blue-600">
            <HiEye className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-xs">OBJECT TELEMETRY INSPECTOR</h3>
            <p className="text-[10px] text-slate-500">Persistent Track ID: #{track.track_id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={track.state === 'MOVING' ? 'active' : track.state === 'STATIONARY' ? 'warning' : 'info'}>
            {track.state}
          </Badge>
          <button onClick={onClose} className="p-1 rounded bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200">
            <HiXMark className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-2.5 rounded bg-slate-50 border border-slate-200 space-y-0.5">
          <span className="text-[10px] text-slate-500 uppercase font-bold">Class / Conf</span>
          <p className="font-bold text-slate-900">{track.object_class} ({(track.confidence * 100).toFixed(0)}%)</p>
        </div>
        <div className="p-2.5 rounded bg-slate-50 border border-slate-200 space-y-0.5">
          <span className="text-[10px] text-slate-500 uppercase font-bold">Current Speed</span>
          <p className="font-bold text-blue-700">{track.velocity ? `${track.velocity.toFixed(1)} MPH` : '0.0 MPH'}</p>
        </div>
        <div className="p-2.5 rounded bg-slate-50 border border-slate-200 space-y-0.5">
          <span className="text-[10px] text-slate-500 uppercase font-bold">Highway Lane</span>
          <p className="font-bold text-slate-900">{track.lane || 'Lane 1'}</p>
        </div>
        <div className="p-2.5 rounded bg-slate-50 border border-slate-200 space-y-0.5">
          <span className="text-[10px] text-slate-500 uppercase font-bold">Track Lifetime</span>
          <p className="font-bold text-slate-900">{track.time_alive ? `${track.time_alive.toFixed(1)}s` : '0.0s'}</p>
        </div>
      </div>

      <div className="p-2.5 rounded bg-slate-50 border border-slate-200 space-y-1 text-[11px] text-slate-700">
        <div className="flex items-center justify-between">
          <span>Current Position (X, Y): <strong>({track.current_position?.[0]}, {track.current_position?.[1]})</strong></span>
          <span>Frames Alive: <strong>{track.frame_count || 1}</strong></span>
        </div>
      </div>
    </div>
  );
};

export default ObjectInspector;
