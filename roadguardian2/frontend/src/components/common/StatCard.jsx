import React from 'react';

const StatCard = ({ title, value, subtext, icon: Icon, color = 'blue', trend }) => {
  const colorMap = {
    blue: 'border-blue-200 text-blue-600 bg-blue-50',
    red: 'border-red-200 text-red-600 bg-red-50',
    emerald: 'border-emerald-200 text-emerald-600 bg-emerald-50',
    amber: 'border-amber-200 text-amber-600 bg-amber-50',
  };

  const style = colorMap[color] || colorMap.blue;

  return (
    <div className="bg-white p-4 rounded border border-slate-300 shadow-sm flex items-center justify-between">
      <div>
        <p className="text-[11px] uppercase font-mono font-bold text-slate-500">{title}</p>
        <h3 className="text-2xl font-bold font-mono text-slate-900 mt-0.5 tracking-tight">
          {value}
        </h3>
        <p className="text-xs text-slate-500 font-sans mt-1">{subtext}</p>
      </div>

      <div className="text-right flex flex-col items-end gap-2">
        {Icon && (
          <div className={`p-2.5 rounded border ${style}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
        {trend && (
          <span className="text-[11px] font-mono font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
            {trend}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
