import React from 'react';

const ObjectStatsPanel = ({ stats = {} }) => {
  const categories = [
    { key: 'cars', label: 'Cars', count: stats.cars || 0, color: 'text-blue-700' },
    { key: 'trucks', label: 'Trucks', count: stats.trucks || 0, color: 'text-indigo-700' },
    { key: 'buses', label: 'Buses', count: stats.buses || 0, color: 'text-cyan-700' },
    { key: 'motorcycles', label: 'Motorcycles', count: stats.motorcycles || 0, color: 'text-amber-700' },
    { key: 'bicycles', label: 'Bicycles', count: stats.bicycles || 0, color: 'text-emerald-700' },
    { key: 'persons', label: 'Persons', count: stats.persons || 0, color: 'text-red-700' },
  ];

  return (
    <div className="bg-white p-4 rounded border border-slate-300 space-y-3 font-mono text-xs shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
        <h3 className="font-bold font-sans text-slate-900 uppercase tracking-wide text-xs">
          PERCEPTION OBJECT BREAKDOWN
        </h3>
        <span className="text-[10px] text-slate-500 font-bold">YOLO INFRASTRUCTURE</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {categories.map((cat) => (
          <div key={cat.key} className="p-2.5 rounded bg-slate-50 border border-slate-200 text-center space-y-0.5">
            <span className="text-[10px] text-slate-500 uppercase font-bold">{cat.label}</span>
            <p className={`text-xl font-bold ${cat.color}`}>{cat.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ObjectStatsPanel;
