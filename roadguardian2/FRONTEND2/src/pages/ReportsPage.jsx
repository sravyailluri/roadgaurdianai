import React, { useState } from 'react';

const ReportsPage = () => {
  const [timeframe, setTimeframe] = useState('daily');

  const reportData = {
    daily: {
      period: 'Today (05 Aug 2026)',
      totalIncidents: 4,
      collisions: 1,
      stalledVehicles: 2,
      debris: 1,
      avgResponseTime: '6.4 mins',
      resolvedRate: '100%'
    },
    weekly: {
      period: 'This Week (30 Jul - 05 Aug 2026)',
      totalIncidents: 22,
      collisions: 5,
      stalledVehicles: 12,
      debris: 5,
      avgResponseTime: '7.1 mins',
      resolvedRate: '95.4%'
    },
    monthly: {
      period: 'This Month (August 2026)',
      totalIncidents: 89,
      collisions: 18,
      stalledVehicles: 48,
      debris: 23,
      avgResponseTime: '6.8 mins',
      resolvedRate: '97.8%'
    }
  };

  const current = reportData[timeframe] || reportData.daily;

  const handleDownloadPDF = () => {
    alert(`Downloading Official NHIMS ${timeframe.toUpperCase()} Incident Summary PDF Report...`);
  };

  const handleExportCSV = () => {
    alert(`Exporting Raw NHIMS Incident Logs to CSV File...`);
  };

  return (
    <div className="space-y-5 max-w-5xl mx-auto font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] text-[#4B3628]">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D8C3AF] pb-3">
        <div>
          <h1 className="text-xl font-bold uppercase text-[#6B4E3D] tracking-tight">
            HIGHWAY INCIDENT REPORTS & ANALYTICS
          </h1>
          <p className="text-xs text-[#7A5A43] mt-1 leading-5">
            Generate and export official NHAI incident summaries and response telemetry.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 rounded-lg bg-[#EFE3D3] hover:bg-[#E2D2BD] border border-[#D5C2B1] text-[#6B4E3D] text-xs font-semibold transition-colors cursor-pointer"
          >
            Export CSV Data
          </button>

          <button
            onClick={handleDownloadPDF}
            className="px-4 py-2 rounded-lg bg-[#6B4E3D] hover:bg-[#5A3E2E] text-white text-xs font-semibold transition-colors cursor-pointer shadow"
          >
            Download PDF Report
          </button>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="flex items-center gap-2 p-1.5 bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl text-xs shadow-sm">
        <span className="text-[#7A5A43] font-bold px-2">Timeframe:</span>
        <button
          onClick={() => setTimeframe('daily')}
          className={`px-4 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
            timeframe === 'daily'
              ? 'bg-[#6B4E3D] text-white shadow'
              : 'text-[#6B4E3D] hover:bg-[#EFE3D3]'
          }`}
        >
          Daily Incidents
        </button>
        <button
          onClick={() => setTimeframe('weekly')}
          className={`px-4 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
            timeframe === 'weekly'
              ? 'bg-[#6B4E3D] text-white shadow'
              : 'text-[#6B4E3D] hover:bg-[#EFE3D3]'
          }`}
        >
          Weekly Incidents
        </button>
        <button
          onClick={() => setTimeframe('monthly')}
          className={`px-4 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
            timeframe === 'monthly'
              ? 'bg-[#6B4E3D] text-white shadow'
              : 'text-[#6B4E3D] hover:bg-[#EFE3D3]'
          }`}
        >
          Monthly Incidents
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#FCF8F2] border border-[#E3D4C4] space-y-1 shadow-sm">
          <span className="text-[#7A5A43] uppercase font-bold text-[11px]">Total Incidents</span>
          <p className="text-xl font-bold text-[#6B4E3D]">{current.totalIncidents}</p>
          <span className="text-[#7A5A43]">{current.period}</span>
        </div>

        <div className="p-4 rounded-xl bg-[#FCF8F2] border border-[#E3D4C4] space-y-1 shadow-sm">
          <span className="text-[#7A5A43] uppercase font-bold text-[11px]">Avg Response Time</span>
          <p className="text-xl font-bold text-[#166534]">{current.avgResponseTime}</p>
          <span className="text-[#7A5A43]">Dispatch to Scene</span>
        </div>

        <div className="p-4 rounded-xl bg-[#FCF8F2] border border-[#E3D4C4] space-y-1 shadow-sm">
          <span className="text-[#7A5A43] uppercase font-bold text-[11px]">Vehicle Collisions</span>
          <p className="text-xl font-bold text-[#9B1C1C]">{current.collisions}</p>
          <span className="text-[#7A5A43]">Verified Collisions</span>
        </div>

        <div className="p-4 rounded-xl bg-[#FCF8F2] border border-[#E3D4C4] space-y-1 shadow-sm">
          <span className="text-[#7A5A43] uppercase font-bold text-[11px]">Resolution Rate</span>
          <p className="text-xl font-bold text-[#6B4E3D]">{current.resolvedRate}</p>
          <span className="text-[#7A5A43]">Closed & Cleared</span>
        </div>
      </div>

      {/* Summary Table */}
      <div className="bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl p-4 space-y-3 text-xs shadow-sm">
        <h3 className="font-bold text-[#6B4E3D] uppercase tracking-wider text-xs border-b border-[#D5C2B1] pb-2">
          Incident Category Summary ({current.period})
        </h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#EFE3D3] border-b border-[#D5C2B1] text-[#6B4E3D] font-bold uppercase text-[11px]">
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Count</th>
              <th className="px-4 py-3">Avg Dispatch ETA</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3D4C4] text-[#4B3628]">
            <tr className="hover:bg-[#F3E6D7] transition-colors">
              <td className="px-4 py-3 font-semibold text-[#6B4E3D]">Vehicle Collision</td>
              <td className="px-4 py-3 font-bold text-[#9B1C1C]">{current.collisions}</td>
              <td className="px-4 py-3 text-[#7A5A43]">6.0 mins</td>
              <td className="px-4 py-3"><span className="px-2.5 py-0.5 rounded bg-[#E6F4EA] text-[#166534] border border-[#A7F3D0] font-semibold">Resolved</span></td>
            </tr>
            <tr className="hover:bg-[#F3E6D7] transition-colors">
              <td className="px-4 py-3 font-semibold text-[#6B4E3D]">Stalled Vehicle / Shoulder Hazard</td>
              <td className="px-4 py-3 font-bold text-[#8A634C]">{current.stalledVehicles}</td>
              <td className="px-4 py-3 text-[#7A5A43]">7.2 mins</td>
              <td className="px-4 py-3"><span className="px-2.5 py-0.5 rounded bg-[#E6F4EA] text-[#166534] border border-[#A7F3D0] font-semibold">Resolved</span></td>
            </tr>
            <tr className="hover:bg-[#F3E6D7] transition-colors">
              <td className="px-4 py-3 font-semibold text-[#6B4E3D]">Carriageway Debris</td>
              <td className="px-4 py-3 font-bold text-[#8A634C]">{current.debris}</td>
              <td className="px-4 py-3 text-[#7A5A43]">8.5 mins</td>
              <td className="px-4 py-3"><span className="px-2.5 py-0.5 rounded bg-[#E6F4EA] text-[#166534] border border-[#A7F3D0] font-semibold">Resolved</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportsPage;
