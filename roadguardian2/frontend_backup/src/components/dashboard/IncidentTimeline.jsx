import React from 'react';
import { HiChartBar, HiArrowTrendingUp } from 'react-icons/hi2';

const IncidentTimeline = ({ data = [] }) => {
  const defaultTimeline = [
    { time: '08:00', incidents: 1, alerts: 2, height: '35%' },
    { time: '09:00', incidents: 2, alerts: 3, height: '50%' },
    { time: '10:00', incidents: 4, alerts: 6, height: '85%' },
    { time: '11:00', incidents: 3, alerts: 4, height: '65%' },
    { time: '12:00', incidents: 5, alerts: 8, height: '95%' },
    { time: '13:00', incidents: 2, alerts: 3, height: '45%' },
    { time: '14:00', incidents: 1, alerts: 2, height: '30%' },
  ];

  const timelineData = data.length > 0 ? data : defaultTimeline;

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <HiChartBar className="w-5 h-5 text-cyan-400" />
          <h2 className="text-sm font-bold font-mono tracking-wider text-white">INCIDENT FREQUENCY TIMELINE</h2>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-cyan-500 inline-block"/> Incidents</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-red-500/80 inline-block"/> Alerts</span>
        </div>
      </div>

      {/* Futuristic Bar Graphic Chart */}
      <div className="h-40 flex items-end justify-between gap-3 px-2 pt-4 pb-2">
        {timelineData.map((item, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
            {/* Bar Pair */}
            <div className="w-full flex items-end justify-center gap-1 h-full">
              <div 
                style={{ height: item.height || `${(item.incidents || 1) * 20}%` }} 
                className="w-3/5 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t group-hover:shadow-glow-cyan transition-all duration-300 relative"
              >
                <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 px-1.5 py-0.5 rounded text-[10px] font-mono text-cyan-300 z-20 pointer-events-none">
                  {item.incidents}
                </div>
              </div>
              <div 
                style={{ height: `${(item.alerts || 1) * 15}%` }} 
                className="w-2/5 bg-gradient-to-t from-red-600 to-red-400 rounded-t transition-all duration-300 opacity-80"
              />
            </div>
            <span className="text-[10px] font-mono text-slate-400 group-hover:text-slate-200">
              {item.time}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-800/80">
        <span>PEAK TRAFFIC WINDOW: 10:00 - 12:00</span>
        <span className="text-emerald-400 flex items-center gap-1">
          <HiArrowTrendingUp className="w-3.5 h-3.5" /> +14% AVG VERIFICATION ACCURACY
        </span>
      </div>
    </div>
  );
};

export default IncidentTimeline;
