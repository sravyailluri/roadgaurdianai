import React from 'react';
import { HiExclamationTriangle, HiClock, HiMapPin } from 'react-icons/hi2';
import Badge from '../common/Badge';

const RecentIncidents = ({ incidents = [] }) => {
  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <HiExclamationTriangle className="w-5 h-5 text-amber-400" />
          <h2 className="text-sm font-bold font-mono tracking-wider text-white">RECENT INCIDENTS</h2>
        </div>
        <span className="text-[11px] font-mono text-slate-400">REALTIME</span>
      </div>

      <div className="space-y-3 overflow-y-auto max-h-[300px] pr-1">
        {incidents.length > 0 ? (
          incidents.map((inc) => (
            <div 
              key={inc.id} 
              className="p-3.5 rounded-xl glass-card border border-slate-800/80 hover:border-cyan-500/30 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-1.5">
                <Badge variant={inc.severity}>
                  {inc.severity} // {(inc.confidence * 100).toFixed(0)}% CONF
                </Badge>
                <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                  <HiClock className="w-3 h-3 text-slate-500" />
                  {inc.timestamp ? new Date(inc.timestamp).toLocaleTimeString() : 'Just now'}
                </span>
              </div>

              <h4 className="text-xs font-semibold text-slate-200 mb-1">
                {inc.description || 'Highway Incident Detected'}
              </h4>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mt-2">
                <span className="flex items-center gap-1 text-slate-400">
                  <HiMapPin className="w-3 h-3 text-cyan-400" />
                  {inc.camera_name || `Camera #${inc.camera_id}`}
                </span>
                <span className="uppercase text-[10px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                  {inc.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-slate-500 font-mono text-xs">
            NO INCIDENTS RECORDED
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentIncidents;
