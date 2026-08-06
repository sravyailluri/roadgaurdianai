import React from 'react';
import { HiBellAlert, HiMiniShieldExclamation } from 'react-icons/hi2';
import Badge from '../common/Badge';

const RecentAlerts = ({ alerts = [] }) => {
  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <HiBellAlert className="w-5 h-5 text-red-400" />
          <h2 className="text-sm font-bold font-mono tracking-wider text-white">DISPATCH ALERTS</h2>
        </div>
        <span className="text-[11px] font-mono text-slate-400">SMS / WEBHOOK</span>
      </div>

      <div className="space-y-3 overflow-y-auto max-h-[300px] pr-1">
        {alerts.length > 0 ? (
          alerts.map((alt) => (
            <div 
              key={alt.id} 
              className="p-3.5 rounded-xl glass-card border border-slate-800/80 hover:border-red-500/30 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-mono text-red-400 font-bold flex items-center gap-1">
                  <HiMiniShieldExclamation className="w-3.5 h-3.5" />
                  {alt.id}
                </span>
                <Badge variant={alt.severity}>{alt.severity}</Badge>
              </div>

              <p className="text-xs text-slate-300 font-mono mb-2">
                {alt.message}
              </p>

              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>TIMESTAMP: {alt.timestamp}</span>
                <span className="text-cyan-400 font-medium">DISPATCH QUEUED</span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-slate-500 font-mono text-xs">
            NO ACTIVE DISPATCH ALERTS
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentAlerts;
